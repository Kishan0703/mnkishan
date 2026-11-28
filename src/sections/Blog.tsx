import { motion } from "framer-motion";
import React from "react";
import Link from "next/link";

import { BlogTicket } from "@/components/blog/BlogTicket";
import SectionHeader from "@/components/ui/SectionHeading";
import Doodle from "@/components/ui/Doodle";
import { useBlogPosts } from "@/hooks/usePortfolioContent";

const cardMotion = {
  initial: { opacity: 0, y: 42, scale: 0.98 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, margin: "-80px" },
  transition: {
    duration: 0.65,
    ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
  },
};

/** How many posts are shown inline before the "See more" link. */
const VISIBLE_POSTS = 2;

export default function Blog() {
  const { items: posts } = useBlogPosts();

  const visiblePosts = posts.slice(0, VISIBLE_POSTS);

  return (
    <section
      id="blog"
      className="bg-bg-tertiary relative z-10 flex w-full flex-col px-4 py-8 sm:px-8 md:py-14 lg:py-16"
    >
      <Doodle
        src="/doodles/Red_Search.png"
        width={120}
        x={92}
        y={10}
        rotation={-16}
        className="hidden lg:block"
      />
      <Doodle
        src="/doodles/Barcode.png"
        width={150}
        x={6}
        y={88}
        rotation={12}
        className="hidden lg:block"
      />
      <Doodle
        src="/doodles/Computer.png"
        width={120}
        x={90}
        y={52}
        rotation={-8}
        className="hidden lg:block"
      />
      <Doodle
        src="/doodles/Red_Badge_2.png"
        width={100}
        x={8}
        y={40}
        rotation={18}
        className="hidden lg:block"
      />
      <Doodle
        src="/doodles/Star.png"
        width={90}
        x={88}
        y={30}
        rotation={-10}
        className="hidden lg:block"
      />

      <motion.div
        className="mx-auto w-full max-w-5xl pb-6 sm:pb-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <SectionHeader
          id="blog-heading"
          title="Blog"
          subtitle="Field Notes"
          inverted
        />
      </motion.div>

      <div className="relative z-20 mx-auto flex w-full max-w-md flex-col gap-6 sm:max-w-xl md:max-w-4xl md:gap-7 lg:max-w-5xl">
        {visiblePosts.map((post, index) => (
          <motion.div
            key={post.id}
            {...cardMotion}
            transition={{
              ...cardMotion.transition,
              delay: Math.min(index * 0.05, 0.15),
            }}
          >
            <BlogTicket post={post} />
          </motion.div>
        ))}

        <motion.div
          className="flex justify-center pt-1"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link
            href="/blog"
            className="focus-visible:ring-text-primary font-gochi inline-flex min-h-10 items-center justify-center rounded-md border-2 border-[#3E3124] bg-[#E9D3BB] px-6 text-xl text-[#3E3124] shadow-[4px_4px_0_#3E3124] transition-transform hover:scale-105 hover:-rotate-1 focus-visible:ring-2 focus-visible:outline-none"
          >
            See more
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
