"use client";

import Navbar from "@/components/Navbar";
import { motion, type Variants } from "framer-motion";
import Link from "next/link";

const stats = [
  { value: "12+", label: "Projects Built" },
  { value: "4+", label: "Years Coding" },
  { value: "3", label: "Industries" },
  { value: "∞", label: "Ideas Explored" },
];

const projects = [
  {
    title: "School Management System",
    description:
      "Complete student management platform built with Laravel and JavaScript.",
  },
  {
    title: "AI Livestream Automation",
    description:
      "Experimental startup project using AI for automated camera directing.",
  },
];

const repositories = [
  {
    name: "school-management",
    status: "Public",
    description:
      "Student enrollment, grading, schedules, reports, and administration.",
    tags: ["Laravel", "MySQL", "JavaScript"],
  },
  {
    name: "ai-livestream",
    status: "Startup",
    description: "AI-powered automatic camera operator system.",
    tags: ["Python", "OpenCV", "AI"],
  },
];

const skills = [
  "Frontend Development",
  "Backend Development",
  "Video Editing",
  "Color Grading",
  "UI/UX Design",
  "Laravel",
  "React",
  "Flutter",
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

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] font-[Arial,Helvetica,sans-serif] text-white">
      <Navbar />

      <motion.section
        animate="show"
        className="py-20"
        initial="hidden"
        variants={staggerContainer}
      >
        <motion.div
          className="mx-auto grid w-[90%] max-w-[1300px] grid-cols-2 items-center gap-[50px] max-[900px]:grid-cols-1"
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp}>
            <h1 className="mb-5 text-[60px] font-bold leading-none max-[900px]:text-[40px]">
              Building Products, Not Just Code.
            </h1>

            <p className="text-lg leading-[1.7] text-[#8b949e]">
              Full-stack developer and multimedia creator focused on turning
              ideas into working products. Inspired by GitHub workflows,
              filmmaking creativity, and startup execution.
            </p>

            <div className="mt-[30px] flex gap-[15px]">
              <Link
                href="/projects"
                className="cursor-pointer rounded-lg border-0 bg-[#238636] px-[22px] py-3 text-white"
              >
                View Projects
              </Link>
              <Link
                href="/collaborate"
                className="cursor-pointer rounded-lg border border-[#30363d] bg-[#161b22] px-[22px] py-3 text-white"
              >
                Contact Me
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="rounded-xl border border-[#30363d] bg-[#161b22] p-5"
            variants={fadeUp}
          >
            <div className="flex h-[300px] items-center justify-center rounded-lg bg-[#0d1117] text-[#8b949e]">
              Project Showcase Preview
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      <AnimatedSection className="py-[50px]">
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <motion.div
            className="grid grid-cols-4 gap-5 max-[900px]:grid-cols-1"
            variants={staggerContainer}
          >
            {stats.map((stat) => (
              <motion.div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-[25px]"
                key={stat.label}
                variants={fadeUp}
              >
                <h2 className="mb-2.5 text-2xl font-bold">{stat.value}</h2>
                <p>{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <motion.h2
            className="mb-[25px] text-[32px] font-bold"
            variants={fadeUp}
          >
            Featured Outputs
          </motion.h2>

          <motion.div
            className="grid grid-cols-2 gap-[25px] max-[900px]:grid-cols-1"
            variants={staggerContainer}
          >
            {projects.map((project) => (
              <motion.div
                className="overflow-hidden rounded-xl border border-[#30363d] bg-[#161b22]"
                key={project.title}
                variants={fadeUp}
              >
                <div className="flex h-[250px] items-center justify-center bg-[#21262d] text-[#8b949e]">
                  Screenshot / Video
                </div>
                <div className="p-5">
                  <h3 className="mb-2.5 text-xl font-bold">{project.title}</h3>
                  <p className="leading-[1.6] text-[#8b949e]">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <motion.h2
            className="mb-[25px] text-[32px] font-bold"
            variants={fadeUp}
          >
            Repository Showcase
          </motion.h2>

          <motion.div
            className="grid grid-cols-2 gap-5 max-[900px]:grid-cols-1"
            variants={staggerContainer}
          >
            {repositories.map((repo) => (
              <motion.div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-5"
                key={repo.name}
                variants={fadeUp}
              >
                <div className="mb-2.5 flex justify-between">
                  <span className="font-bold text-[#58a6ff]">{repo.name}</span>
                  <span>{repo.status}</span>
                </div>

                <p className="mb-[15px] leading-[1.6] text-[#8b949e]">
                  {repo.description}
                </p>

                <div className="flex flex-wrap gap-2.5">
                  {repo.tags.map((tag) => (
                    <span
                      className="rounded-[20px] bg-[#21262d] px-2.5 py-1.5 text-[13px]"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <motion.h2
            className="mb-[25px] text-[32px] font-bold"
            variants={fadeUp}
          >
            Skills
          </motion.h2>

          <motion.div
            className="grid grid-cols-4 gap-5 max-[900px]:grid-cols-1"
            variants={staggerContainer}
          >
            {skills.map((skill) => (
              <motion.div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-5"
                key={skill}
                variants={fadeUp}
              >
                {skill}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <motion.h2
            className="mb-[25px] text-[32px] font-bold"
            variants={fadeUp}
          >
            About
          </motion.h2>

          <motion.div
            className="rounded-xl border border-[#30363d] bg-[#161b22] p-[30px]"
            variants={fadeUp}
          >
            <p className="leading-[1.8] text-[#8b949e]">
              I am James Ricarte, a developer and multimedia creator passionate
              about building products that combine technology, design, and
              storytelling. My work ranges from web applications and mobile
              development to filmmaking, editing, and startup concepts.
            </p>
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <motion.h2
            className="mb-[25px] text-[32px] font-bold"
            variants={fadeUp}
          >
            Contact
          </motion.h2>

          <motion.div
            className="rounded-xl border border-[#30363d] bg-[#161b22] p-[30px]"
            variants={fadeUp}
          >
            <p>Email: your@email.com</p>
            <p>GitHub: github.com/yourname</p>
            <p>LinkedIn: linkedin.com/in/yourname</p>
          </motion.div>
        </div>
      </AnimatedSection>

      <footer className="mt-[50px] border-t border-[#30363d] py-10 text-center text-[#8b949e]">
        © 2026 James Ricarte
      </footer>
    </main>
  );
}
