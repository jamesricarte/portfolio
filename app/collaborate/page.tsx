import Navbar from "@/components/Navbar";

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

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#0d1117] font-[Arial,Helvetica,sans-serif] text-white">
      <Navbar />

      <section className="py-[70px]">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <h1 className="mb-[15px] text-5xl font-bold max-[1000px]:text-4xl">
            Collaborate
          </h1>

          <p className="max-w-[800px] leading-[1.8] text-[#8b949e]">
            Interested in collaborating, building a product, discussing a
            startup idea, or creating something together? Choose a communication
            channel below.
          </p>
        </div>
      </section>

      <section className="pb-[60px]">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-xl border border-[#30363d] bg-[#161b22] p-[25px]">
            <div>
              <h3 className="mb-2.5 text-xl font-bold">Current Availability</h3>

              <p className="text-[#8b949e]">
                Available for collaborations, freelance projects, creative
                production, and startup discussions.
              </p>
            </div>

            <div className="rounded-[20px] bg-[#238636] px-[18px] py-2.5 text-sm">
              Open for Opportunities
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <h2 className="mb-[25px] text-[32px] font-bold">
            Communication Channels
          </h2>

          <div className="grid grid-cols-4 gap-5 max-[1000px]:grid-cols-1">
            {contactMethods.map((method) => (
              <div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-[25px]"
                key={method.title}
              >
                <h3 className="mb-3 text-xl font-bold">{method.title}</h3>

                <p className="mb-[15px] leading-[1.7] text-[#8b949e]">
                  {method.description}
                </p>

                <div className="text-[#58a6ff]">{method.link}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <h2 className="mb-[25px] text-[32px] font-bold">
            Collaboration Areas
          </h2>

          <div className="grid grid-cols-3 gap-5 max-[1000px]:grid-cols-1">
            {collaborationAreas.map((area) => (
              <div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-[25px]"
                key={area.title}
              >
                <h3 className="mb-3 text-xl font-bold">{area.title}</h3>

                <p className="leading-[1.8] text-[#8b949e]">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <h2 className="mb-[25px] text-[32px] font-bold">
            Project Discussion Workflow
          </h2>

          <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-[35px]">
            <p className="leading-[1.8] text-[#8b949e]">
              How most collaborations typically start.
            </p>

            <div className="mt-[25px] grid grid-cols-4 gap-5 max-[1000px]:grid-cols-1">
              {workflowSteps.map((step) => (
                <div
                  className="rounded-[10px] bg-[#21262d] p-5"
                  key={step.label}
                >
                  <h4 className="mb-2.5 font-bold">{step.label}</h4>

                  <p className="leading-[1.7] text-[#8b949e]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <h2 className="mb-[25px] text-[32px] font-bold">
            Start a Discussion
          </h2>

          <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-[35px]">
            <div className="mt-5 grid grid-cols-2 gap-5 max-[1000px]:grid-cols-1">
              <input
                className="w-full rounded-lg border border-[#30363d] bg-[#0d1117] p-[15px] text-white outline-none"
                placeholder="Your Name"
                type="text"
              />

              <input
                className="w-full rounded-lg border border-[#30363d] bg-[#0d1117] p-[15px] text-white outline-none"
                placeholder="Your Email"
                type="email"
              />
            </div>

            <input
              className="mt-5 w-full rounded-lg border border-[#30363d] bg-[#0d1117] p-[15px] text-white outline-none"
              placeholder="Project / Subject"
              type="text"
            />

            <textarea
              className="mt-5 h-[180px] w-full resize-none rounded-lg border border-[#30363d] bg-[#0d1117] p-[15px] text-white outline-none"
              placeholder="Describe your idea, project, or inquiry..."
            />

            <button className="mt-5 cursor-pointer rounded-lg border-0 bg-[#238636] px-[25px] py-3.5 text-white">
              Open Discussion
            </button>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <h2 className="mb-[25px] text-[32px] font-bold">Frequently Asked</h2>

          <div className="grid grid-cols-2 gap-5 max-[1000px]:grid-cols-1">
            {faqs.map((faq) => (
              <div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-[25px]"
                key={faq.question}
              >
                <h4 className="mb-3 font-bold">{faq.question}</h4>

                <p className="leading-[1.8] text-[#8b949e]">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] py-10 text-center text-[#8b949e]">
        © 2026 James Ricarte
      </footer>
    </main>
  );
}
