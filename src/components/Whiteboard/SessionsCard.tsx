"use client";

import { motion } from "framer-motion";
import SketchCard from "./SketchCard";
import MarkerHeading from "./MarkerHeading";

const sessionNotes = [
  "Taken technical sessions at colleges as a resource person — hands-on, in the lab, on the stack I actually build with.",
  "No slide marathons. Everyone codes along, breaks something and leaves with it running.",
  "Teaching shows me the holes in my own understanding. Half my best notes started as a student's question.",
];

const rotations = ["-rotate-1", "rotate-1", "-rotate-1"];

export default function SessionsCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <SketchCard rotate="left" className="!p-4 sm:!p-5">
        <MarkerHeading>Technical Sessions</MarkerHeading>

        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:mt-4">
          {sessionNotes.map((note, index) => (
            <motion.div
              key={note}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              whileHover={{
                y: -4,
                rotate: 0,
                scale: 1.015,
              }}
              className={rotations[index]}
            >
              <div
                className="
                  relative
                  min-h-16
                  rounded-2xl
                  border-[2px]
                  border-[#3E3124]
                  bg-[#FFF8F0]
                  p-3
                  shadow-md
                "
              >
                <div className="absolute -top-1.5 left-4 h-4 w-12 rotate-[-8deg] rounded bg-[#ead9c7]" />

                <p className="font-gochi mt-1.5 text-sm leading-snug text-[#3E3124] sm:text-base">
                  {note}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </SketchCard>
    </motion.div>
  );
}
