import Image from "next/image";
import { ArrowUpRight, CalendarDays } from "lucide-react";

import { BlogPost } from "@/types/types";

type BlogTicketProps = {
  post: BlogPost;
};

/**
 * Blog card.
 *
 * Deliberately mirrors the ticket layout used by `ProjectTicket` and
 * `ExperienceTicket` so the blog section reads as part of the same sketchbook.
 */
export const BlogTicket = ({ post }: BlogTicketProps) => {
  return (
    <article className="bg-bg-primary @container relative w-full rounded-[1.5rem] transition-all duration-300 md:rounded-[2.25rem]">
      <div className="bg-bg-tertiary absolute top-0 left-0 z-20 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full sm:h-12 sm:w-12 md:h-15 md:w-15" />
      <div className="bg-bg-tertiary absolute top-0 right-0 z-20 h-12 w-12 translate-x-1/2 -translate-y-1/2 rounded-full sm:h-12 sm:w-12 md:h-15 md:w-15" />
      <div className="bg-bg-tertiary absolute bottom-0 left-0 z-20 h-12 w-12 -translate-x-1/2 translate-y-1/2 rounded-full sm:h-12 sm:w-12 md:h-15 md:w-15" />
      <div className="bg-bg-tertiary absolute right-0 bottom-0 z-20 h-12 w-12 translate-x-1/2 translate-y-1/2 rounded-full sm:h-12 sm:w-12 md:h-15 md:w-15" />

      <div className="xs:p-4 grid h-full grid-cols-1 items-stretch gap-3 p-3.5 sm:p-5 md:grid-cols-[4%_28%_4%_60%_4%] md:gap-0 md:p-[2.8%_1.8%]">
        <div className="flex w-full flex-row items-center justify-between px-2 py-1 md:hidden">
          {Array.from({ length: 15 }).map((_, index) => (
            <span
              key={`blog-left-hole-mobile-${post.id}-${index}`}
              className="bg-bg-tertiary h-2 w-2 rounded-full opacity-60 sm:h-2 sm:w-2"
            />
          ))}
        </div>

        <div className="hidden md:flex md:h-full md:w-auto md:flex-col md:items-center md:justify-between md:px-0">
          {Array.from({ length: 10 }).map((_, index) => (
            <span
              key={`blog-left-hole-desktop-${post.id}-${index}`}
              className="bg-bg-tertiary rounded-full opacity-60 md:h-[1.5cqw] md:w-[1.5cqw]"
            />
          ))}
        </div>

        <div className="border-bg-tertiary/80 flex min-h-[220px] flex-col justify-between gap-4 overflow-hidden rounded-lg border-2 border-dashed bg-[#1d1d1d] p-4 md:mx-1 md:min-h-[300px] md:rounded-xs md:border-[2.5px] md:p-[8%]">
          <div>
            <p className="font-bree text-text-primary text-sm font-black tracking-wide">
              Article {String(post.id).padStart(2, "0")}
            </p>
            <h3 className="font-bree text-text-primary mt-3 text-2xl leading-tight font-bold tracking-wide md:text-[clamp(1.4rem,2.25cqw,2.4rem)]">
              {post.title}
            </h3>
            {post.tagline ? (
              <p className="font-bree mt-2 text-base leading-snug font-bold text-white md:text-[clamp(.9rem,1cqw,1.1rem)]">
                {post.tagline}
              </p>
            ) : null}
          </div>

          <div className="border-t border-dashed border-white/10 pt-3">
            <p className="font-bree flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#F5F5F5] opacity-80 md:text-[clamp(.8rem,.9cqw,1rem)]">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5" />
                {post.publishedAt}
              </span>
              {post.readingTime ? <span>{post.readingTime}</span> : null}
            </p>

            <a
              href={post.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Read ${post.title} on dev.to`}
              className="focus-visible:ring-text-primary hover:border-text-primary hover:text-text-primary mt-3 inline-flex h-10 items-center gap-2 rounded-md border border-white/15 px-3 text-sm font-bold text-white transition-colors focus-visible:ring-2 focus-visible:outline-none"
            >
              Read on dev.to
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>

        <div className="relative my-2 flex items-center justify-center md:my-0 md:h-full">
          <div className="border-bg-tertiary/60 w-full border-t-2 border-dashed md:h-full md:w-auto md:border-t-0 md:border-l-2" />
          <div className="bg-bg-tertiary absolute top-0 z-30 hidden h-[3.5cqw] max-h-[42px] w-[3.5cqw] max-w-[42px] -translate-y-[135%] rounded-full md:block" />
          <div className="bg-bg-tertiary absolute bottom-0 z-30 hidden h-[3.5cqw] max-h-[42px] w-[3.5cqw] max-w-[42px] translate-y-[135%] rounded-full md:block" />
        </div>

        <div className="border-bg-tertiary/80 flex min-h-[270px] flex-col justify-between gap-5 overflow-hidden rounded-lg border-2 border-dashed bg-[#1d1d1d] p-4 md:mx-1 md:rounded-sm md:border-[2.5px] md:p-[2.5%]">
          <div>
            {post.coverImage ? (
              <div className="relative mb-4 aspect-[1000/420] w-full overflow-hidden rounded-sm border border-white/10 bg-[#111]">
                <Image
                  src={post.coverImage}
                  alt={`Cover image for ${post.title}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
            ) : null}

            <h4 className="font-bree text-text-primary text-base font-bold tracking-wide sm:text-lg md:text-[clamp(1rem,1.6cqw,1.45rem)]">
              Summary:
            </h4>
            <p className="font-bree mt-2 text-sm leading-6 text-[#F5F5F5] opacity-95 sm:text-[15px] md:text-[clamp(.8rem,.95cqw,1rem)]">
              {post.summary}
            </p>

            <ul className="font-bree mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-[#F5F5F5] opacity-95 sm:text-[15px] md:text-[clamp(.8rem,.92cqw,.98rem)]">
              {post.achievements.map((achievement) => (
                <li key={achievement}>{achievement}</li>
              ))}
            </ul>
          </div>

          {post.tags.length ? (
            <div>
              <h4 className="font-bree text-text-primary mb-2 text-base font-bold tracking-wide sm:text-lg md:text-[clamp(1rem,1.6cqw,1.45rem)]">
                Tags:
              </h4>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-2.5 text-xs font-bold text-white"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="flex w-full flex-row items-center justify-between px-2 py-1 md:hidden">
          {Array.from({ length: 15 }).map((_, index) => (
            <span
              key={`blog-right-hole-mobile-${post.id}-${index}`}
              className="bg-bg-tertiary h-2 w-2 rounded-full opacity-60 sm:h-2 sm:w-2"
            />
          ))}
        </div>

        <div className="hidden md:flex md:h-full md:w-auto md:flex-col md:items-center md:justify-between md:px-0">
          {Array.from({ length: 10 }).map((_, index) => (
            <span
              key={`blog-right-hole-desktop-${post.id}-${index}`}
              className="bg-bg-tertiary rounded-full opacity-60 md:h-[1.5cqw] md:w-[1.5cqw]"
            />
          ))}
        </div>
      </div>

      <div className="bg-bg-tertiary absolute top-[45%] left-0 z-30 h-5 w-5 -translate-x-1/2 rounded-full md:hidden" />
      <div className="bg-bg-tertiary absolute top-[45%] right-0 z-30 h-5 w-5 translate-x-1/2 rounded-full md:hidden" />
    </article>
  );
};
