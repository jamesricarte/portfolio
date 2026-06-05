"use client";

import Navbar from "@/components/Navbar";
import { motion, type Variants } from "framer-motion";

const capabilities = [
  {
    title: "Frontend",
    description:
      "Interfaces, interactions, design systems, and user experiences.",
  },
  {
    title: "Backend",
    description: "APIs, databases, business logic, and architecture.",
  },
  {
    title: "Multimedia",
    description: "Filmmaking, editing, color grading, and storytelling.",
  },
  {
    title: "Product",
    description: "Validation, planning, execution, and startup thinking.",
  },
];

const disciplines = [
  {
    title: "Software Development",
    description:
      "Designing and building web applications, mobile experiences, dashboards, management systems, and digital products.",
  },
  {
    title: "Creative Production",
    description:
      "Producing visual stories through filming, editing, motion design, and color grading.",
  },
];

const technicalStacks = [
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind"],
  },
  {
    title: "Backend",
    items: ["Laravel", "PHP", "Node.js", "REST API"],
  },
  {
    title: "Database",
    items: ["MySQL", "PostgreSQL", "Database Design"],
  },
  {
    title: "Mobile",
    items: ["Flutter", "Responsive Design"],
  },
];

const creativeStacks = [
  {
    title: "Production",
    items: ["Filmmaking", "Photography", "Directing"],
  },
  {
    title: "Editing",
    items: ["Premiere Pro", "Story Editing", "Audio Sync"],
  },
  {
    title: "Color",
    items: ["DaVinci Resolve", "Color Grading", "Look Development"],
  },
  {
    title: "Design",
    items: ["UI Design", "UX Thinking", "Visual Systems"],
  },
];

const processSteps = [
  {
    title: "Research",
    description: "Understand the problem.",
  },
  {
    title: "Design",
    description: "Create the solution.",
  },
  {
    title: "Build",
    description: "Develop the MVP.",
  },
  {
    title: "Test",
    description: "Validate assumptions.",
  },
  {
    title: "Improve",
    description: "Iterate continuously.",
  },
];

const learningItems = [
  {
    title: "Artificial Intelligence",
    description: "Computer vision, automation, and AI-assisted products.",
  },
  {
    title: "Startup Development",
    description: "Validation, product-market fit, and scalable systems.",
  },
  {
    title: "Mobile Ecosystems",
    description: "Cross-platform applications and mobile-first experiences.",
  },
];

const tools = [
  "VS Code",
  "Git",
  "GitHub",
  "Laravel",
  "React",
  "Flutter",
  "MySQL",
  "Postman",
  "Linux",
  "Premiere Pro",
  "DaVinci Resolve",
  "Photoshop",
];

const timelineGroups = [
  {
    year: "2026",
    events: [
      {
        title: "AI & Startup Focus",
        description: "Exploring AI-powered products and startup concepts.",
      },
      {
        title: "Portfolio Workspace",
        description: "Building a GitHub-inspired product showcase.",
      },
    ],
  },
  {
    year: "2025",
    events: [
      {
        title: "Full-Stack Expansion",
        description: "Deepened backend, frontend, and system design skills.",
      },
      {
        title: "Flutter Exploration",
        description: "Started mobile application development.",
      },
    ],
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

export default function SkillsPage() {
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
            className="mb-[15px] text-5xl font-bold max-[1000px]:text-4xl"
            variants={fadeUp}
          >
            Skills
          </motion.h1>

          <motion.p
            className="max-w-[800px] leading-[1.8] text-[#8b949e]"
            variants={fadeUp}
          >
            The systems, technologies, creative disciplines, and
            product-building skills I use to transform ideas into working
            software, visual experiences, and startup experiments.
          </motion.p>
        </motion.div>
      </motion.section>

      <AnimatedSection className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <motion.h2
            className="mb-[25px] text-[32px] font-bold"
            variants={fadeUp}
          >
            Capability Overview
          </motion.h2>

          <motion.div
            className="grid grid-cols-4 gap-5 max-[1000px]:grid-cols-1"
            variants={staggerContainer}
          >
            {capabilities.map((capability) => (
              <motion.div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-[25px]"
                key={capability.title}
                variants={fadeUp}
              >
                <h2 className="mb-2.5 text-2xl font-bold">
                  {capability.title}
                </h2>
                <p className="leading-[1.6] text-[#8b949e]">
                  {capability.description}
                </p>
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
            Core Disciplines
          </motion.h2>

          <motion.div
            className="grid grid-cols-2 gap-[25px] max-[1000px]:grid-cols-1"
            variants={staggerContainer}
          >
            {disciplines.map((discipline) => (
              <motion.div
                className="overflow-hidden rounded-xl border border-[#30363d] bg-[#161b22]"
                key={discipline.title}
                variants={fadeUp}
              >
                <div className="flex h-[220px] items-center justify-center bg-[#21262d] text-[#8b949e]">
                  Showcase Video / Image
                </div>

                <div className="p-[25px]">
                  <h3 className="mb-3 text-xl font-bold">{discipline.title}</h3>

                  <p className="leading-[1.8] text-[#8b949e]">
                    {discipline.description}
                  </p>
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
            Technical Stack
          </motion.h2>

          <motion.div
            className="grid grid-cols-4 gap-5 max-[1000px]:grid-cols-1"
            variants={staggerContainer}
          >
            {technicalStacks.map((stack) => (
              <motion.div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-5"
                key={stack.title}
                variants={fadeUp}
              >
                <h4 className="mb-[15px] font-bold text-[#58a6ff]">
                  {stack.title}
                </h4>

                <ul className="list-none">
                  {stack.items.map((item) => (
                    <li className="py-2 text-[#8b949e]" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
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
            Creative Stack
          </motion.h2>

          <motion.div
            className="grid grid-cols-4 gap-5 max-[1000px]:grid-cols-1"
            variants={staggerContainer}
          >
            {creativeStacks.map((stack) => (
              <motion.div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-5"
                key={stack.title}
                variants={fadeUp}
              >
                <h4 className="mb-[15px] font-bold text-[#58a6ff]">
                  {stack.title}
                </h4>

                <ul className="list-none">
                  {stack.items.map((item) => (
                    <li className="py-2 text-[#8b949e]" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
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
            How I Build Products
          </motion.h2>

          <motion.div
            className="rounded-xl border border-[#30363d] bg-[#161b22] p-[30px]"
            variants={staggerContainer}
          >
            <motion.div
              className="mt-5 grid grid-cols-5 gap-5 max-[1000px]:grid-cols-1"
              variants={staggerContainer}
            >
              {processSteps.map((step) => (
                <motion.div
                  className="rounded-[10px] bg-[#21262d] p-5 text-center"
                  key={step.title}
                  variants={fadeUp}
                >
                  <h4 className="mb-2.5 font-bold">{step.title}</h4>
                  <p>{step.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <motion.h2
            className="mb-[25px] text-[32px] font-bold"
            variants={fadeUp}
          >
            Currently Exploring
          </motion.h2>

          <motion.div
            className="grid grid-cols-3 gap-5 max-[1000px]:grid-cols-1"
            variants={staggerContainer}
          >
            {learningItems.map((item) => (
              <motion.div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-[25px]"
                key={item.title}
                variants={fadeUp}
              >
                <h3 className="mb-3 text-xl font-bold">{item.title}</h3>
                <p className="leading-[1.8] text-[#8b949e]">
                  {item.description}
                </p>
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
            Toolbelt
          </motion.h2>

          <motion.div
            className="grid grid-cols-6 gap-[15px] max-[1000px]:grid-cols-1"
            variants={staggerContainer}
          >
            {tools.map((tool) => (
              <motion.div
                className="rounded-[10px] border border-[#30363d] bg-[#161b22] p-[18px] text-center"
                key={tool}
                variants={fadeUp}
              >
                {tool}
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
            Skill Evolution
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
                    className="mb-5 border-l-2 border-[#30363d] pl-5"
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

      <footer className="border-t border-[#30363d] py-10 text-center text-[#8b949e]">
        © 2026 James Ricarte
      </footer>
    </main>
  );
}
