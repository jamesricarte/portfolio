"use client";

import Navbar from "@/components/Navbar";
import { motion, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const featuredOutputs = [
  {
    eyebrow: "Full-stack platform",
    title: "School Management System",
    description:
      "A complete academic management platform for enrollment, grading, schedules, student records, and reporting.",
    tags: ["Laravel", "MySQL", "JavaScript"],
  },
  {
    eyebrow: "AI experiment",
    title: "AI Livestream Automation",
    description:
      "A computer vision system that explores real-time subject tracking and automated camera workflows for creators.",
    tags: ["Python", "OpenCV", "AI"],
  },
];

const projects = [
  {
    name: "creator-dashboard",
    description: "A focused workspace for creators to manage projects and workflows.",
    year: "2025",
  },
  {
    name: "portfolio-v3",
    description: "This evolving developer portfolio and product showcase.",
    year: "2026",
  },
  {
    name: "mobile-ui-lab",
    description: "Flutter prototypes and experiments in mobile design systems.",
    year: "2026",
  },
];

const skills = [
  {
    title: "Frontend Development",
    description: "Responsive interfaces, reusable components, and thoughtful interactions.",
  },
  {
    title: "Backend Development",
    description: "APIs, application logic, integrations, and maintainable systems.",
  },
  {
    title: "Database Design",
    description: "Clear data models and reliable relational database structures.",
  },
  {
    title: "Mobile & Product Design",
    description: "Cross-platform experiences shaped around real user needs.",
  },
];

const stack = [
  { name: "HTML5", slug: "html5", color: "E34F26" },
  { name: "CSS3", slug: "css", color: "663399" },
  { name: "JavaScript", slug: "javascript", color: "F7DF1E" },
  { name: "TypeScript", slug: "typescript", color: "3178C6" },
  { name: "React", slug: "react", color: "61DAFB" },
  { name: "Next.js", slug: "nextdotjs", color: "FFFFFF" },
  { name: "Tailwind CSS", slug: "tailwindcss", color: "06B6D4" },
  { name: "PHP", slug: "php", color: "777BB4" },
  { name: "Laravel", slug: "laravel", color: "FF2D20" },
  { name: "Node.js", slug: "nodedotjs", color: "5FA04E" },
  { name: "Flutter", slug: "flutter", color: "02569B" },
  { name: "Python", slug: "python", color: "3776AB" },
  { name: "MySQL", slug: "mysql", color: "4479A1" },
  { name: "PostgreSQL", slug: "postgresql", color: "4169E1" },
  { name: "Git", slug: "git", color: "F05032" },
  { name: "Docker", slug: "docker", color: "2496ED" },
];

const viewport = { once: true, amount: 0.2 };

const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.06 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function AnimatedSection({
  children,
  className,
}: Readonly<{ children: React.ReactNode; className: string }>) {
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

function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  action,
}: Readonly<{
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  action: string;
}>) {
  return (
    <motion.div
      className="mb-8 flex items-end justify-between gap-8 max-[700px]:items-start"
      variants={fadeUp}
    >
      <div className="max-w-[720px]">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#58a6ff]">
          {eyebrow}
        </p>
        <h2 className="mb-3 text-[32px] font-bold leading-tight">{title}</h2>
        <p className="leading-[1.7] text-[#8b949e]">{description}</p>
      </div>
      <Link
        className="shrink-0 rounded-lg border border-[#30363d] bg-[#161b22] px-4 py-2.5 text-sm font-semibold transition-colors hover:border-[#8b949e] hover:bg-[#21262d]"
        href={href}
      >
        {action} <span aria-hidden="true">→</span>
      </Link>
    </motion.div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] font-[Arial,Helvetica,sans-serif] text-white">
      <Navbar />

      <motion.section
        animate="show"
        className="py-20 max-[700px]:py-14"
        initial="hidden"
        variants={staggerContainer}
      >
        <motion.div
          className="mx-auto grid w-[90%] max-w-[1300px] grid-cols-[1.05fr_0.95fr] items-center gap-[60px] max-[900px]:grid-cols-1"
          variants={staggerContainer}
        >
          <motion.div variants={fadeUp}>
            <p className="mb-3 text-lg text-[#58a6ff]">Hi, I&apos;m James.</p>
            <h1 className="mb-5 max-w-[700px] text-[60px] font-bold leading-[1.05] max-[700px]:text-[42px]">
              I build useful software from idea to interface.
            </h1>
            <p className="max-w-[650px] text-lg leading-[1.8] text-[#8b949e]">
              I&apos;m a newly graduated BS Information Technology student and a
              full-stack developer focused on web applications, mobile
              experiences, backend systems, and AI-powered tools.
            </p>
            <div className="mt-8 flex flex-wrap gap-[15px]">
              <Link
                className="rounded-lg bg-[#238636] px-[22px] py-3 font-semibold transition-colors hover:bg-[#2ea043]"
                href="/projects"
              >
                Explore my work
              </Link>
              <Link
                className="rounded-lg border border-[#30363d] bg-[#161b22] px-[22px] py-3 font-semibold transition-colors hover:bg-[#21262d]"
                href="/collaborate"
              >
                Let&apos;s connect
              </Link>
            </div>
          </motion.div>

          <motion.div className="flex min-h-[430px] items-center justify-center" variants={fadeUp}>
            <Image
              alt="Portrait of James Ricarte"
              className="h-[430px] w-auto object-contain drop-shadow-[0_24px_32px_rgba(0,0,0,0.35)] max-[900px]:h-[360px]"
              height={1536}
              preload
              src="/hero-portrait.png"
              width={1024}
            />
          </motion.div>
        </motion.div>
      </motion.section>

      <AnimatedSection className="border-y border-[#21262d] bg-[#0b0f14] py-20">
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <SectionHeading
            action="View all outputs"
            description="A selection of the systems and experiments that best represent how I solve problems and turn ideas into working products."
            eyebrow="Selected work"
            href="/projects"
            title="Featured Outputs"
          />
          <motion.div className="grid grid-cols-2 gap-6 max-[800px]:grid-cols-1" variants={staggerContainer}>
            {featuredOutputs.map((output, index) => (
              <motion.article
                className="group overflow-hidden rounded-xl border border-[#30363d] bg-[#161b22]"
                key={output.title}
                variants={fadeUp}
              >
                <div className="flex h-[230px] items-center justify-center bg-[#21262d] p-8">
                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[#30363d] bg-[#161b22] text-3xl font-bold text-[#58a6ff] transition-transform group-hover:scale-105">
                    0{index + 1}
                  </div>
                </div>
                <div className="p-6">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#58a6ff]">{output.eyebrow}</p>
                  <h3 className="mb-3 text-xl font-bold">{output.title}</h3>
                  <p className="mb-5 leading-[1.7] text-[#8b949e]">{output.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {output.tags.map((tag) => (
                      <span className="rounded-full bg-[#21262d] px-3 py-1.5 text-xs" key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <SectionHeading
            action="All projects"
            description="More products, technical explorations, and ongoing builds from my development journey."
            eyebrow="What I've built"
            href="/projects"
            title="Projects"
          />
          <motion.div className="grid grid-cols-3 gap-5 max-[900px]:grid-cols-1" variants={staggerContainer}>
            {projects.map((project) => (
              <motion.article className="rounded-xl border border-[#30363d] bg-[#161b22] p-6" key={project.name} variants={fadeUp}>
                <div className="mb-4 flex items-center justify-between gap-4">
                  <span className="font-bold text-[#58a6ff]">{project.name}</span>
                  <span className="text-sm text-[#8b949e]">{project.year}</span>
                </div>
                <p className="leading-[1.7] text-[#8b949e]">{project.description}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="border-y border-[#21262d] bg-[#0b0f14] py-20">
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <SectionHeading
            action="Explore skills"
            description="The capabilities I bring together to design, build, and improve complete digital products."
            eyebrow="Capabilities"
            href="/skills"
            title="Skills"
          />
          <motion.div className="grid grid-cols-4 gap-5 max-[1000px]:grid-cols-2 max-[600px]:grid-cols-1" variants={staggerContainer}>
            {skills.map((skill, index) => (
              <motion.article className="rounded-xl border border-[#30363d] bg-[#161b22] p-6" key={skill.title} variants={fadeUp}>
                <span className="mb-6 block font-mono text-sm text-[#58a6ff]">0{index + 1}</span>
                <h3 className="mb-3 text-lg font-bold">{skill.title}</h3>
                <p className="text-sm leading-[1.7] text-[#8b949e]">{skill.description}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <SectionHeading
            action="Full tech stack"
            description="Languages, frameworks, databases, and tools I have used across coursework, personal projects, and experiments."
            eyebrow="Tools I use"
            href="/skills"
            title="Technology Stack"
          />
          <motion.div className="grid grid-cols-8 gap-4 max-[1050px]:grid-cols-4 max-[600px]:grid-cols-2" variants={staggerContainer}>
            {stack.map((technology) => (
              <motion.div
                className="flex min-h-[132px] flex-col items-center justify-center gap-4 rounded-xl border border-[#30363d] bg-[#161b22] p-4 text-center transition-colors hover:bg-[#21262d]"
                key={technology.name}
                variants={fadeUp}
              >
                {/* The Simple Icons CDN keeps official brand marks crisp at every size. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={`${technology.name} logo`}
                  className="h-10 w-10 object-contain"
                  height="40"
                  loading="lazy"
                  src={`https://cdn.simpleicons.org/${technology.slug}/${technology.color}`}
                  width="40"
                />
                <span className="text-xs font-semibold text-[#c9d1d9]">{technology.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="border-y border-[#21262d] bg-[#0b0f14] py-20">
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <SectionHeading
            action="More about me"
            description="A little more about where I come from and the path that shaped the way I build."
            eyebrow="Background"
            href="/profile"
            title="About"
          />
          <motion.div className="grid grid-cols-[1.1fr_0.9fr] overflow-hidden rounded-xl border border-[#30363d] bg-[#161b22] max-[850px]:grid-cols-1" variants={fadeUp}>
            <div className="flex flex-col justify-center p-10 max-[600px]:p-6">
              <span className="mb-5 w-fit rounded-full border border-[#30363d] bg-[#21262d] px-3 py-1.5 text-xs font-semibold text-[#58a6ff]">Class of 2026</span>
              <h3 className="mb-3 text-3xl font-bold">Bachelor of Science in Information Technology</h3>
              <p className="mb-5 text-lg text-[#c9d1d9]">Divine Word College of Legazpi</p>
              <p className="max-w-[620px] leading-[1.8] text-[#8b949e]">
                I recently graduated with a BSIT degree from Divine Word College of Legazpi. My time there strengthened my foundation in software development and gave me the space to turn classroom learning into practical, working systems.
              </p>
            </div>
            <div className="relative flex min-h-[410px] items-center justify-center bg-[#21262d] p-8">
              <div className="absolute inset-5 rounded-lg border border-dashed border-[#484f58]" />
              <div className="relative text-center text-[#8b949e]">
                <svg aria-hidden="true" className="mx-auto mb-4 h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5A1.5 1.5 0 0 0 21.75 18V6A1.5 1.5 0 0 0 20.25 4.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Z" />
                </svg>
                <p className="font-semibold text-[#c9d1d9]">Graduation photo</p>
                <p className="mt-1 text-sm">Placeholder image</p>
              </div>
            </div>
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="py-20">
        <div className="mx-auto w-[90%] max-w-[1300px]">
          <motion.div className="flex items-center justify-between gap-10 rounded-xl border border-[#30363d] bg-[#161b22] p-10 max-[750px]:flex-col max-[750px]:items-start max-[600px]:p-6" variants={fadeUp}>
            <div className="max-w-[720px]">
              <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#58a6ff]">Contact</p>
              <h2 className="mb-3 text-[32px] font-bold leading-tight">Have an idea worth building?</h2>
              <p className="leading-[1.8] text-[#8b949e]">I&apos;m always glad to talk about software projects, entry-level opportunities, creative collaborations, or interesting technical problems. Tell me what you have in mind.</p>
            </div>
            <Link className="shrink-0 rounded-lg bg-[#238636] px-6 py-3 font-semibold transition-colors hover:bg-[#2ea043]" href="/collaborate">
              Go to contact page <span aria-hidden="true">→</span>
            </Link>
          </motion.div>
        </div>
      </AnimatedSection>

      <footer className="border-t border-[#30363d] py-10 text-center text-[#8b949e]">
        © 2026 James Ricarte. Built with curiosity and code.
      </footer>
    </main>
  );
}
