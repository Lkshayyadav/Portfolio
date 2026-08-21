'use client'

import React, { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { GitMerge, ChevronDown, ChevronUp } from "lucide-react"
import { fallbackContributions } from "@/lib/github"
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip"

interface Contribution {
  title: string
  description: string
  repository: string
  link: string
  date: string
  type?: "feature" | "fix" | "perf" | "docs" | "refactor" | "test" | "chore"
  state?: "open" | "closed" | "merged"
}

const GITHUB_ACHIEVEMENTS = [
  {
    id: "yolo",
    title: "YOLO",
    description: "Merged a pull request without code review",
    image: "https://github.githubassets.com/assets/yolo-default-be0bbff04951.png",
  },
  {
    id: "pull-shark",
    title: "Pull Shark",
    description: "Opened pull requests that have been merged",
    image: "https://github.githubassets.com/assets/pull-shark-default-498c279a747d.png",
  },
  {
    id: "quickdraw",
    title: "Quickdraw",
    description: "Closed an issue or pull request within 5 minutes of opening",
    image: "https://github.githubassets.com/assets/quickdraw-default-39c6aec8ff89.png",
  },
]

export default function OpenSourceContributionsCard() {
  const [contributions, setContributions] = useState<Contribution[]>(fallbackContributions)
  const [showAll, setShowAll] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadContributions = async () => {
      try {
        setLoading(true)
        const response = await fetch("/api/github-contributions?username=Lkshayyadav&limit=50")
        const data = await response.json()
        if (data.success && data.contributions && data.contributions.length > 0) {
          setContributions(data.contributions)
        }
      } catch (error) {
        console.error("Failed to load GitHub contributions:", error)
      } finally {
        setLoading(false)
      }
    }

    loadContributions()
  }, [])

  const displayedContributions = showAll ? contributions : contributions.slice(0, 3)

  return (
    <div className="flex flex-col gap-5">
      {/* GitHub Achievements Bar */}
      <div className="bg-transparent py-1">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-semibold flex items-center gap-2">
            <span>GitHub Achievements</span>
          </h4>
          <span className="text-[11px] text-neutral-400 dark:text-neutral-500 font-mono">3 Badges</span>
        </div>

        <div className="flex items-center gap-4 sm:gap-6">
          {GITHUB_ACHIEVEMENTS.map((badge) => (
            <Tooltip key={badge.id}>
              <TooltipTrigger asChild>
                <motion.div
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 cursor-pointer group bg-neutral-100 dark:bg-neutral-900/60 px-3 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-800"
                >
                  <div className="w-6 h-6 relative shrink-0">
                    <Image
                      src={badge.image}
                      alt={badge.title}
                      width={24}
                      height={24}
                      className="w-full h-full object-contain"
                      unoptimized
                    />
                  </div>
                  <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300 group-hover:text-black dark:group-hover:text-white transition-colors">
                    {badge.title}
                  </span>
                </motion.div>
              </TooltipTrigger>
              <TooltipContent className="max-w-[200px] text-center">
                <p className="font-semibold text-xs">{badge.title}</p>
                <p className="text-[10px] text-neutral-400 mt-0.5">{badge.description}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </div>

      {/* Sleek Minimalist Pull Requests List */}
      <div className="pt-2">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-semibold">
            Latest Pull Requests & Activity
          </h4>
        </div>

        <div className="divide-y divide-neutral-200/60 dark:divide-neutral-800/60">
          {displayedContributions.map((contribution, index) => (
            <Link
              key={contribution.title + index}
              href={contribution.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-baseline justify-between gap-4 py-2.5 hover:text-black dark:hover:text-white transition-colors"
            >
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <GitMerge className="w-3.5 h-3.5 text-purple-500 shrink-0" />
                <span className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 group-hover:text-black dark:group-hover:text-white transition-colors truncate font-normal">
                  {contribution.title}
                </span>
                <span className="hidden sm:inline-block text-[11px] text-neutral-400 dark:text-neutral-500 font-mono shrink-0">
                  · {contribution.repository}
                </span>
              </div>
              <span className="text-[11px] font-mono text-neutral-400 dark:text-neutral-500 shrink-0">
                {contribution.date}
              </span>
            </Link>
          ))}
        </div>

        {/* Minimal Show More / Show Less toggle */}
        {contributions.length > 3 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="mt-2 text-xs text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 inline-flex items-center gap-1 transition-colors font-medium"
          >
            <span>{showAll ? "Show less" : `Show ${contributions.length - 3} more...`}</span>
            {showAll ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>
        )}
      </div>
    </div>
  )
}
