"use client";

import Navbar from "@/components/Navbar";
import { motion, type Variants } from "framer-motion";

const filters = [
  "All",
  "Web Apps",
  "Mobile Apps",
  "AI",
  "Multimedia",
  "Startups",
];

const featuredTags = ["AI", "Computer Vision", "OpenCV", "Startup"];

const repositories = [
  {
    name: "school-management",
    status: "Public",
    description:
      "Enrollment, grading, schedules, student records, and reporting system.",
    tags: ["Laravel", "MySQL", "JavaScript"],
    year: "2025",
  },
  {
    name: "creator-dashboard",
    status: "Public",
    description:
      "Dashboard system for content creators to manage projects and workflows.",
    tags: ["React", "Node"],
    year: "2025",
  },
  {
    name: "portfolio-v3",
    status: "Public",
    description:
      "Personal portfolio inspired by modern developer workflows and product showcases.",
    tags: ["HTML", "CSS", "Design"],
    year: "2026",
  },
  {
    name: "mobile-ui-lab",
    status: "Research",
    description:
      "Collection of mobile design systems, prototypes, and Flutter experiments.",
    tags: ["Flutter", "UI/UX"],
    year: "2026",
  },
];

const timelineGroups = [
  {
    year: "2026",
    events: [
      {
        title: "Portfolio Workspace Released",
        description: "Created a GitHub-inspired portfolio experience.",
      },
      {
        title: "AI Livestream MVP Research",
        description: "Started validation and technical prototyping.",
      },
    ],
  },
  {
    year: "2025",
    events: [
      {
        title: "School Management System",
        description: "Completed full-stack academic management platform.",
      },
      {
        title: "React and Flutter Expansion",
        description: "Explored cross-platform application development.",
      },
    ],
  },
];

const labItems = [
  {
    title: "AI Livestream Automation",
    description:
      "Building an AI camera operator for solo creators and livestreamers.",
    status: "Validation",
  },
  {
    title: "Film Production SaaS",
    description: "Exploring tools that simplify video production workflows.",
    status: "Research",
  },
  {
    title: "Creator Collaboration Platform",
    description:
      "Investigating ways creators can find and collaborate with teams.",
    status: "Idea",
  },
];

const viewport = { once: true, amount: 0.24 };

const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.08,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

function AnimatedSection({
  children,
  className,
}: Readonly<{
  children: React.ReactNode;
  className: string;
}>) {
  return (
    <motion.section
      className={className}
      initial="hidden"
      variants={staggerContainer}
      viewport={viewport}
      whileInView="show"
    >
      {children}
    </motion.section>
  );
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#0d1117] font-[Arial,Helvetica,sans-serif] text-white">
      <Navbar />

      <motion.section
        animate="show"
        className="py-[60px]"
        initial="hidden"
        variants={staggerContainer}
      >
        <motion.div
          className="mx-auto w-[90%] max-w-[1400px]"
          variants={staggerContainer}
        >
          <motion.h1
            className="mb-[15px] text-5xl font-bold max-[900px]:text-4xl"
            variants={fadeUp}
          >
            Projects
          </motion.h1>

          <motion.p
            className="max-w-[800px] leading-[1.8] text-[#8b949e]"
            variants={fadeUp}
          >
            A collection of products, systems, startup experiments, creative
            tools, and software projects I have designed, built, and explored.
            Browse outputs, milestones, and project evolution.
          </motion.p>
        </motion.div>
      </motion.section>

      <AnimatedSection className="pb-10">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <motion.div
            className="flex flex-wrap gap-[15px]"
            variants={staggerContainer}
          >
            {filters.map((filter) => (
              <motion.div
                className="cursor-pointer rounded-lg border border-[#30363d] bg-[#161b22] px-[18px] py-2.5 transition-colors hover:bg-[#21262d]"
                key={filter}
                variants={fadeUp}
              >
                {filter}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="pb-20 pt-[30px]">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <motion.h2
            className="mb-[25px] text-[32px] font-bold"
            variants={fadeUp}
          >
            Featured Output
          </motion.h2>

          <motion.div
            className="overflow-hidden rounded-[14px] border border-[#30363d] bg-[#161b22]"
            variants={fadeUp}
          >
            <div className="flex h-[450px] items-center justify-center bg-[#21262d] text-xl text-[#8b949e] max-[900px]:h-[280px]">
              Featured Video / Interactive Demo
            </div>

            <div className="p-[30px]">
              <h2 className="mb-[15px] text-2xl font-bold">
                AI Livestream Automation
              </h2>

              <p className="mb-5 leading-[1.8] text-[#8b949e]">
                An experimental AI-powered virtual camera operator that
                automatically tracks subjects, analyzes scenes, and assists
                creators during livestream production.
              </p>

              <div className="flex flex-wrap gap-2.5">
                {featuredTags.map((tag) => (
                  <div
                    className="rounded-[20px] bg-[#21262d] px-3 py-1.5 text-[13px]"
                    key={tag}
                  >
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <motion.h2
            className="mb-[25px] text-[32px] font-bold"
            variants={fadeUp}
          >
            Project Repositories
          </motion.h2>

          <motion.div
            className="grid grid-cols-2 gap-[25px] max-[900px]:grid-cols-1"
            variants={staggerContainer}
          >
            {repositories.map((repo) => (
              <motion.div
                className="overflow-hidden rounded-xl border border-[#30363d] bg-[#161b22]"
                key={repo.name}
                variants={fadeUp}
              >
                <div className="flex h-[220px] items-center justify-center bg-[#21262d] text-[#8b949e]">
                  Project Output Preview
                </div>

                <div className="p-5">
                  <div className="mb-2.5 flex justify-between">
                    <div className="font-bold text-[#58a6ff]">{repo.name}</div>
                    <div>{repo.status}</div>
                  </div>

                  <p className="my-[15px] leading-[1.7] text-[#8b949e]">
                    {repo.description}
                  </p>

                  <div className="flex flex-wrap gap-2.5">
                    {repo.tags.map((tag) => (
                      <div
                        className="rounded-[20px] bg-[#21262d] px-3 py-1.5 text-[13px]"
                        key={tag}
                      >
                        {tag}
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex justify-between text-sm text-[#8b949e]">
                    <span>Case Study</span>
                    <span>{repo.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <motion.h2
            className="mb-[25px] text-[32px] font-bold"
            variants={fadeUp}
          >
            Milestones
          </motion.h2>

          <motion.div
            className="rounded-xl border border-[#30363d] bg-[#161b22] p-[30px]"
            variants={staggerContainer}
          >
            {timelineGroups.map((group) => (
              <motion.div key={group.year} variants={fadeUp}>
                <div className="mb-[15px] text-2xl text-[#58a6ff]">
                  {group.year}
                </div>

                {group.events.map((event) => (
                  <div
                    className="mb-5 border-l-2 border-[#30363d] pl-[25px]"
                    key={event.title}
                  >
                    <h4 className="mb-2 font-bold">{event.title}</h4>
                    <p className="text-[#8b949e]">{event.description}</p>
                  </div>
                ))}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <motion.h2
            className="mb-[25px] text-[32px] font-bold"
            variants={fadeUp}
          >
            Experiment Lab
          </motion.h2>

          <motion.div
            className="grid grid-cols-3 gap-5 max-[900px]:grid-cols-1"
            variants={staggerContainer}
          >
            {labItems.map((item) => (
              <motion.div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-[25px]"
                key={item.title}
                variants={fadeUp}
              >
                <h3 className="mb-3 text-xl font-bold">{item.title}</h3>

                <p className="mb-[15px] leading-[1.7] text-[#8b949e]">
                  {item.description}
                </p>

                <div className="inline-block rounded-[20px] bg-[#21262d] px-3 py-1.5 text-[13px]">
                  {item.status}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      <footer className="border-t border-[#30363d] py-10 text-center text-[#8b949e]">
        © 2026 James Ricarte
      </footer>
    </main>
  );
}
