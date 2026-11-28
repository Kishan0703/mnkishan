import { StoredBlogPost } from "@/types/content";

/**
 * The published DEV articles that the blog section renders by default.
 *
 * Each post links out to the original publication and reuses the article cover
 * image, which is served from `/public/blog/`.
 */
export const seedBlogPosts: StoredBlogPost[] = [
  {
    id: 1,
    title:
      "I Had 4 Days to Tackle a 29-Page Issue Document. Here's How I Ran Parallel AI Agents with Git Worktrees",
    tagline: "Parallel AI coding agents, isolated with Git worktrees",
    summary:
      "A 29-page requirement document with 30+ issues landed with a four-day deadline. Instead of running one agent sequentially, I split the work across multiple OpenCode sessions, each in its own Git worktree, and stacked the branches so dependent work could land on top of each other. This is the write-up of that workflow — what worked, where the integration hurt, and what I would change next time.",
    url: "https://dev.to/kishanmn/i-had-4-days-to-tackle-a-29-page-issue-document-heres-how-i-ran-parallel-ai-agents-with-git-3a8l",
    coverImage: "/blog/parallel-ai-agents.png",
    publishedAt: "Nov 18, 2026",
    tags: ["AI", "Git", "Productivity", "Software Development"],
    readingTime: "12 min read",
    achievements: [
      "Ran roughly 10 branches and several OpenCode sessions in parallel, each isolated in a dedicated Git worktree so agents never shared a working directory.",
      "Decoupled task assignment from prompt writing: every brief carried the problem, expected behaviour, module boundaries and acceptance criteria instead of a vague instruction.",
      "Assigned the same issue to two agents on purpose, then reviewed both implementations on correctness, architectural fit, maintainability, testing and integration cost before picking one.",
      "Handled a stacked branch history with cherry-picking to move only the commits that were actually useful into the integration branch, instead of merging everything wholesale.",
      "Resolved a 17-file merge conflict by reading what each implementation was trying to achieve, then fixed type errors and snapshot drift in roughly half an hour after integrating.",
      "Kept a known baseline of 28 pre-existing test failures so new regressions could be told apart from noise — the run landed at around 4,000 passing tests.",
    ],
  },
  {
    id: 2,
    title: "CI Is a Distributed System. You're Not Writing It Like One.",
    tagline: "Shared state, concurrency keys and verification provenance",
    summary:
      "My CI failures kept looking like application bugs, but they were distributed systems problems: shared mutable cache state, non-deterministic external inputs, concurrency groups that did not actually coordinate, and a verification step that was validating its own output. This article reframes a pipeline as a DAG of independent processes and walks through the six questions I now ask before trusting a green checkmark.",
    url: "https://dev.to/kishanmn/ci-is-a-distributed-system-youre-not-writing-it-like-one-469k",
    coverImage: "/blog/ci-distributed-system.png",
    publishedAt: "Nov 28, 2026",
    tags: ["CI/CD", "Testing", "Productivity", "Programming"],
    readingTime: "15 min read",
    achievements: [
      "Traced weeks of flaky pipeline failures to shared mutable state in the runner cache and the artifact store rather than to application logic.",
      "Explained why `a && b || c` quietly falls back to the staging secret when the production secret is missing, and how a `test -n` guard happily passed on the wrong database URL.",
      "Found that workflow-level and job-level concurrency groups are separate namespaces — `database-release-production` and `database-production` protect nothing from each other.",
      "Documented that `cancel-in-progress: false` still only keeps a single pending run, and that `queue: max` is what release workflows actually need.",
      "Traced a security hole where the apply workflow regenerated its own schema preview and verified that against itself, making the human approval step decorative.",
      "Put together a six-question review checklist: topology, shared state, dependency semantics, non-deterministic inputs, what is actually protected, and whether the verification is meaningful.",
    ],
  },
];
