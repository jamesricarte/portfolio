"use client";

import ProjectCard from "@/app/projects/components/ProjectCard";
import ProjectFilters from "@/app/projects/components/ProjectFilters";
import useProjects from "@/app/projects/hooks/useProjects";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

export default function ProjectsContent() {
  const {
    featuredProject,
    filteredProjects,
    projectFilters,
    selectedFilter,
    setSelectedFilter,
    fadeUp,
    filterResults,
    staggerContainer,
    viewport,
  } = useProjects();

  return (
    <>
      <motion.header
        animate="show"
        className="py-20 max-[700px]:py-14"
        initial="hidden"
        variants={staggerContainer}
      >
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <motion.p
            className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#58a6ff]"
            variants={fadeUp}
          >
            Projects
          </motion.p>
          <motion.h1
            className="mb-5 max-w-[850px] text-[60px] font-bold leading-[1.05] max-[700px]:text-[42px]"
            variants={fadeUp}
          >
            Projects
          </motion.h1>
          <motion.p
            className="max-w-[760px] text-lg leading-[1.8] text-[#8b949e]"
            variants={fadeUp}
          >
            A collection of mobile and web products I have built across
            commerce, education, scheduling, and operations—each one turning a
            practical problem into a working system.
          </motion.p>
        </div>
      </motion.header>

      <motion.section
        className="border-y border-[#21262d] bg-[#0b0f14] py-20"
        initial="hidden"
        variants={staggerContainer}
        viewport={viewport}
        whileInView="show"
      >
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <motion.div className="mb-8" variants={fadeUp}>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#58a6ff]">
              Featured build
            </p>
            <h2 className="text-[32px] font-bold leading-tight">
              Featured Output
            </h2>
          </motion.div>
          <ProjectCard
            cardNumber={1}
            featured
            project={featuredProject}
            variants={fadeUp}
          />
        </div>
      </motion.section>

      <motion.section
        className="py-20"
        initial="hidden"
        variants={staggerContainer}
        viewport={viewport}
        whileInView="show"
      >
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <motion.div className="mb-8 max-w-[720px]" variants={fadeUp}>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#58a6ff]">
              More work
            </p>
            <h2 className="mb-3 text-[32px] font-bold leading-tight">
              Other Projects
            </h2>
            <p className="leading-[1.7] text-[#8b949e]">
              Full-stack systems that explore scheduling, content management,
              student records, authentication, and realtime updates.
            </p>
            <div className="mt-6">
              <ProjectFilters
                filters={projectFilters}
                onFilterChange={setSelectedFilter}
                selectedFilter={selectedFilter}
              />
            </div>
          </motion.div>
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              animate="show"
              className="grid grid-cols-2 gap-6 max-[900px]:grid-cols-1"
              exit="exit"
              initial="hidden"
              key={selectedFilter}
              variants={filterResults}
            >
              {filteredProjects.map(({ project, cardNumber }) => (
                <ProjectCard
                  cardNumber={cardNumber}
                  key={project.name}
                  project={project}
                  variants={fadeUp}
                />
              ))}
              {filteredProjects.length === 0 && (
                <motion.div
                  className="col-span-2 rounded-xl border border-dashed border-[#30363d] bg-[#161b22] px-6 py-14 text-center max-[900px]:col-span-1"
                  variants={fadeUp}
                >
                  <h3 className="mb-2 text-xl font-bold">
                    No {selectedFilter} projects yet
                  </h3>
                  <p className="text-[#8b949e]">
                    New work in this category will appear here as it is added.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.section>

      <section className="border-t border-[#21262d] bg-[#0b0f14] py-20">
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <div className="flex items-center justify-between gap-10 rounded-xl border border-[#30363d] bg-[#161b22] p-10 max-[750px]:flex-col max-[750px]:items-start max-[600px]:p-6">
            <div className="max-w-[720px]">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#58a6ff]">
                Build together
              </p>
              <h2 className="mb-3 text-[32px] font-bold leading-tight">
                Have a problem worth turning into software?
              </h2>
              <p className="leading-[1.8] text-[#8b949e]">
                I&apos;m open to thoughtful collaborations, entry-level
                opportunities, and conversations about useful digital products.
              </p>
            </div>
            <Link
              className="shrink-0 rounded-lg bg-[#238636] px-6 py-3 font-semibold transition-colors hover:bg-[#2ea043]"
              href="/contact"
            >
              Let&apos;s connect <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] py-10 text-center text-[#8b949e]">
        © 2026 James Ricarte. Built with curiosity and code.
      </footer>
    </>
  );
}
