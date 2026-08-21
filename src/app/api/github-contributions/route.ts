import { NextResponse } from "next/server";
import fallbackSnapshot from "@/data/github-contributions-snapshot.json";

export const revalidate = 60; // Cache for 60 seconds

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

const LEVEL_MAP: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

async function fetchGraphQLYear(username: string, token: string, year: number) {
  const from = `${year}-01-01T00:00:00Z`;
  const to = `${year}-12-31T23:59:59Z`;

  const query = `
    query($userName: String!, $from: DateTime!, $to: DateTime!) {
      user(login: $userName) {
        contributionsCollection(from: $from, to: $to) {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                date
                contributionLevel
              }
            }
          }
        }
      }
    }
  `;

  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "User-Agent": "Portfolio-App",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      query,
      variables: { userName: username, from, to },
    }),
    next: { revalidate: 60 },
  });

  if (!res.ok) throw new Error(`GraphQL HTTP ${res.status}`);

  const data = await res.json();
  const cal = data?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) throw new Error("No calendar data in GraphQL response");

  const days: ContributionDay[] = [];
  for (const week of cal.weeks || []) {
    for (const day of week.contributionDays || []) {
      days.push({
        date: day.date,
        count: day.contributionCount || 0,
        level: LEVEL_MAP[day.contributionLevel] ?? (day.contributionCount > 0 ? 1 : 0),
      });
    }
  }

  return {
    total: cal.totalContributions || 0,
    days,
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username") || "Lkshayyadav";
  const token = process.env.GITHUB_TOKEN || process.env.NEXT_PUBLIC_GITHUB_TOKEN;

  const years = [2026, 2025, 2024];
  const totalByYear: Record<string, number> = {};
  const allDays: ContributionDay[] = [];
  const daysByDate: Record<string, ContributionDay> = {};

  if (token) {
    try {
      for (const year of years) {
        try {
          const result = await fetchGraphQLYear(username, token, year);
          totalByYear[year.toString()] = result.total;
          for (const d of result.days) {
            if (!daysByDate[d.date]) {
              daysByDate[d.date] = d;
              allDays.push(d);
            }
          }
        } catch {
          // continue to next year
        }
      }

      if (allDays.length > 0) {
        allDays.sort((a, b) => a.date.localeCompare(b.date));
        return NextResponse.json({
          total: totalByYear,
          contributions: allDays,
        });
      }
    } catch {
      // fallback
    }
  }

  // Use pre-seeded complete snapshot containing all public + private organization commits
  const snapshotData = fallbackSnapshot as {
    total: Record<string, number>;
    contributions: ContributionDay[];
  };

  return NextResponse.json({
    total: snapshotData.total,
    contributions: snapshotData.contributions,
  });
}
