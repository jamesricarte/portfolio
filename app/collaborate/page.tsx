"use client";

import Navbar from "@/components/Navbar";
import { motion, type Variants } from "framer-motion";

const contactMethods = [
  {
    title: "Email",
    description:
      "Best for professional inquiries, project proposals, and long-form discussions.",
    link: "your@email.com",
  },
  {
    title: "GitHub",
    description: "Explore repositories, projects, and development activity.",
    link: "github.com/yourusername",
  },
  {
    title: "LinkedIn",
    description:
      "Professional networking, career opportunities, and partnerships.",
    link: "linkedin.com/in/yourprofile",
  },
  {
    title: "Instagram",
    description:
      "Creative work, behind-the-scenes content, and multimedia projects.",
    link: "instagram.com/yourprofile",
  },
];

const collaborationAreas = [
  {
    title: "Software Projects",
    description:
      "Web applications, mobile apps, dashboards, and full-stack systems.",
  },
  {
    title: "Creative Production",
    description: "Filming, editing, color grading, and multimedia production.",
  },
  {
    title: "Startup Ideas",
    description:
      "Product validation, MVP development, and entrepreneurial ventures.",
  },
];

const workflowSteps = [
  {
    label: "01",
    description: "Initial inquiry and project overview.",
  },
  {
    label: "02",
    description: "Requirements and goals discussion.",
  },
  {
    label: "03",
    description: "Planning and solution proposal.",
  },
  {
    label: "04",
    description: "Execution and collaboration.",
  },
];

const faqs = [
  {
    question: "Do you accept freelance projects?",
    answer: "Placeholder answer about freelance availability.",
  },
  {
    question: "Are you interested in startups?",
    answer: "Placeholder answer about startup collaborations.",
  },
  {
    question: "What technologies do you work with?",
    answer: "Placeholder answer about technical stack.",
  },
  {
    question: "Do you work remotely?",
    answer: "Placeholder answer about remote collaboration.",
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

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0d1117] font-[Arial,Helvetica,sans-serif] text-white">
      <Navbar />

      <motion.section
        animate="show"
        className="py-[70px]"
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
            Collaborate
          </motion.h1>

          <motion.p
            className="max-w-[800px] leading-[1.8] text-[#8b949e]"
            variants={fadeUp}
          >
            Interested in collaborating, building a product, discussing a
            startup idea, or creating something together? Choose a communication
            channel below.
          </motion.p>
        </motion.div>
      </motion.section>

      <AnimatedSection className="pb-[60px]">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <motion.div
            className="flex flex-wrap items-center justify-between gap-5 rounded-xl border border-[#30363d] bg-[#161b22] p-[25px]"
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp}>
              <h3 className="mb-2.5 text-xl font-bold">Current Availability</h3>

              <p className="text-[#8b949e]">
                Available for collaborations, freelance projects, creative
                production, and startup discussions.
              </p>
            </motion.div>

            <motion.div
              className="rounded-[20px] bg-[#238636] px-[18px] py-2.5 text-sm"
              variants={fadeUp}
            >
              Open for Opportunities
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
            Communication Channels
          </motion.h2>

          <motion.div
            className="grid grid-cols-4 gap-5 max-[1000px]:grid-cols-1"
            variants={staggerContainer}
          >
            {contactMethods.map((method) => (
              <motion.div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-[25px]"
                key={method.title}
                variants={fadeUp}
              >
                <h3 className="mb-3 text-xl font-bold">{method.title}</h3>

                <p className="mb-[15px] leading-[1.7] text-[#8b949e]">
                  {method.description}
                </p>

                <div className="text-[#58a6ff]">{method.link}</div>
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
            Collaboration Areas
          </motion.h2>

          <motion.div
            className="grid grid-cols-3 gap-5 max-[1000px]:grid-cols-1"
            variants={staggerContainer}
          >
            {collaborationAreas.map((area) => (
              <motion.div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-[25px]"
                key={area.title}
                variants={fadeUp}
              >
                <h3 className="mb-3 text-xl font-bold">{area.title}</h3>

                <p className="leading-[1.8] text-[#8b949e]">
                  {area.description}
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
            Project Discussion Workflow
          </motion.h2>

          <motion.div
            className="rounded-xl border border-[#30363d] bg-[#161b22] p-[35px]"
            variants={staggerContainer}
          >
            <motion.p
              className="leading-[1.8] text-[#8b949e]"
              variants={fadeUp}
            >
              How most collaborations typically start.
            </motion.p>

            <motion.div
              className="mt-[25px] grid grid-cols-4 gap-5 max-[1000px]:grid-cols-1"
              variants={staggerContainer}
            >
              {workflowSteps.map((step) => (
                <motion.div
                  className="rounded-[10px] bg-[#21262d] p-5"
                  key={step.label}
                  variants={fadeUp}
                >
                  <h4 className="mb-2.5 font-bold">{step.label}</h4>

                  <p className="leading-[1.7] text-[#8b949e]">
                    {step.description}
                  </p>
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
            Start a Discussion
          </motion.h2>

          <motion.div
            className="rounded-xl border border-[#30363d] bg-[#161b22] p-[35px]"
            variants={staggerContainer}
          >
            <motion.div
              className="mt-5 grid grid-cols-2 gap-5 max-[1000px]:grid-cols-1"
              variants={staggerContainer}
            >
              <motion.input
                className="w-full rounded-lg border border-[#30363d] bg-[#0d1117] p-[15px] text-white outline-none"
                placeholder="Your Name"
                type="text"
                variants={fadeUp}
              />

              <motion.input
                className="w-full rounded-lg border border-[#30363d] bg-[#0d1117] p-[15px] text-white outline-none"
                placeholder="Your Email"
                type="email"
                variants={fadeUp}
              />
            </motion.div>

            <motion.input
              className="mt-5 w-full rounded-lg border border-[#30363d] bg-[#0d1117] p-[15px] text-white outline-none"
              placeholder="Project / Subject"
              type="text"
              variants={fadeUp}
            />

            <motion.textarea
              className="mt-5 h-[180px] w-full resize-none rounded-lg border border-[#30363d] bg-[#0d1117] p-[15px] text-white outline-none"
              placeholder="Describe your idea, project, or inquiry..."
              variants={fadeUp}
            />

            <motion.button
              className="mt-5 cursor-pointer rounded-lg border-0 bg-[#238636] px-[25px] py-3.5 text-white"
              variants={fadeUp}
            >
              Open Discussion
            </motion.button>
          </motion.div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <motion.h2
            className="mb-[25px] text-[32px] font-bold"
            variants={fadeUp}
          >
            Frequently Asked
          </motion.h2>

          <motion.div
            className="grid grid-cols-2 gap-5 max-[1000px]:grid-cols-1"
            variants={staggerContainer}
          >
            {faqs.map((faq) => (
              <motion.div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-[25px]"
                key={faq.question}
                variants={fadeUp}
              >
                <h4 className="mb-3 font-bold">{faq.question}</h4>

                <p className="leading-[1.8] text-[#8b949e]">{faq.answer}</p>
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
