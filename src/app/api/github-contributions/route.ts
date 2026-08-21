import { NextResponse } from "next/server";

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
        } catch (e) {
          console.warn(`GraphQL failed for ${year}:`, e);
        }
      }

      if (allDays.length > 0) {
        allDays.sort((a, b) => a.date.localeCompare(b.date));
        return NextResponse.json({
          total: totalByYear,
          contributions: allDays,
        });
      }
    } catch (err) {
      console.error("GraphQL failed, fallback to public scraper:", err);
    }
  }

  // Fallback to public HTML scraping if token is not available
  try {
    for (const year of years) {
      const response = await fetch(
        `https://github.com/users/${username}/contributions?from=${year}-12-01&to=${year}-12-31`,
        {
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          },
        }
      );

      if (!response.ok) continue;
      const html = await response.text();

      const totalMatch =
        html.match(new RegExp(`([0-9,]+)\\s+contributions\\s+in\\s+${year}`, "i")) ||
        html.match(/([0-9,]+)\s+contributions/i);
      const total = totalMatch ? parseInt(totalMatch[1].replace(/,/g, ""), 10) : 0;
      totalByYear[year.toString()] = total;

      const tdMatches = html.match(/<td[^>]*class="[^"]*ContributionCalendar-day[^"]*"[^>]*>/g) || [];
      for (const td of tdMatches) {
        const dateMatch = td.match(/data-date="([0-9-]+)"/);
        const levelMatch = td.match(/data-level="([0-9])"/);
        if (dateMatch && levelMatch) {
          const date = dateMatch[1];
          const level = parseInt(levelMatch[1], 10);
          if (!daysByDate[date]) {
            const dayObj = { date, count: level, level };
            daysByDate[date] = dayObj;
            allDays.push(dayObj);
          }
        }
      }
    }

    allDays.sort((a, b) => a.date.localeCompare(b.date));
    return NextResponse.json({
      total: totalByYear,
      contributions: allDays,
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch contributions" }, { status: 500 });
  }
}
