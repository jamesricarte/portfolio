import Navbar from "@/components/Navbar";

const stats = [
  {
    title: "Projects",
    description: "Total products and systems built.",
  },
  {
    title: "Technologies",
    description: "Tools explored and applied.",
  },
  {
    title: "Creative Works",
    description: "Films, edits, and visual projects.",
  },
  {
    title: "Experiments",
    description: "Ideas tested and validated.",
  },
];

const journeyGroups = [
  {
    label: "Beginning",
    events: [
      {
        title: "Interest in Technology",
        description: "Started exploring software and digital creation.",
      },
      {
        title: "Multimedia Development",
        description: "Learned filming, editing, and visual storytelling.",
      },
    ],
  },
  {
    label: "Growth",
    events: [
      {
        title: "Full-Stack Development",
        description: "Built complete applications from frontend to backend.",
      },
      {
        title: "Startup Exploration",
        description: "Began researching products, validation, and execution.",
      },
    ],
  },
];

const domains = [
  {
    preview: "Software",
    title: "Development",
    description: "Web applications, mobile apps, systems, and digital products.",
  },
  {
    preview: "Multimedia",
    title: "Creative Production",
    description: "Filming, editing, color grading, and visual storytelling.",
  },
  {
    preview: "Startups",
    title: "Entrepreneurship",
    description: "Product validation, execution, and business exploration.",
  },
];

const principles = [
  {
    title: "Build",
    description: "Create tangible outputs instead of endless planning.",
  },
  {
    title: "Learn",
    description: "Continuous growth through projects and execution.",
  },
  {
    title: "Improve",
    description: "Refine systems through iteration and feedback.",
  },
  {
    title: "Create",
    description: "Blend technology and creativity into useful products.",
  },
];

const nowItems = [
  {
    title: "Building",
    description: "Current software projects and experiments.",
  },
  {
    title: "Learning",
    description: "Technologies, frameworks, and business concepts.",
  },
  {
    title: "Exploring",
    description: "Startup ideas, creative projects, and future opportunities.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0d1117] font-[Arial,Helvetica,sans-serif] text-white">
      <Navbar />

      <section className="py-[70px]">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <div className="grid grid-cols-[320px_1fr] items-start gap-10 max-[1000px]:grid-cols-1">
            <div className="rounded-[14px] border border-[#30363d] bg-[#161b22] p-[25px]">
              <div className="mb-5 flex h-[300px] items-center justify-center rounded-xl bg-[#21262d] text-[#8b949e]">
                Profile Image
              </div>

              <h1 className="mb-2 text-[32px] font-bold max-[1000px]:text-[26px]">
                James Ricarte
              </h1>

              <p className="mb-[15px] text-[#8b949e]">
                Developer • Multimedia Creator • Builder
              </p>

              <p className="leading-[1.8] text-[#8b949e]">
                Building products at the intersection of software, design,
                storytelling, and entrepreneurship.
              </p>
            </div>

            <div className="flex flex-col gap-[25px]">
              <div className="rounded-[14px] border border-[#30363d] bg-[#161b22] p-[30px]">
                <h2 className="mb-[15px] text-2xl font-bold">Profile</h2>

                <p className="leading-[1.9] text-[#8b949e]">
                  I enjoy creating systems, products, and experiences that solve
                  problems. My work spans software development, visual
                  storytelling, product design, and startup exploration. Rather
                  than focusing on a single discipline, I enjoy combining
                  technical and creative skills to build complete solutions.
                </p>
              </div>

              <div className="rounded-[14px] border border-[#30363d] bg-[#161b22] p-[30px]">
                <h2 className="mb-[15px] text-2xl font-bold">Why I Build</h2>

                <p className="leading-[1.9] text-[#8b949e]">
                  I am fascinated by the process of turning ideas into reality.
                  Whether it is a web application, a startup concept, or a film
                  project, the challenge of creating something from nothing is
                  what drives me.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <h2 className="mb-[25px] text-[32px] font-bold">
            Workspace Snapshot
          </h2>

          <div className="grid grid-cols-4 gap-5 max-[1000px]:grid-cols-1">
            {stats.map((stat) => (
              <div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-[25px]"
                key={stat.title}
              >
                <h2 className="mb-2.5 text-2xl font-bold">{stat.title}</h2>
                <p className="text-[#8b949e]">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <h2 className="mb-[25px] text-[32px] font-bold">Journey</h2>

          <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-[30px]">
            {journeyGroups.map((group) => (
              <div key={group.label}>
                <div className="mb-[15px] text-2xl text-[#58a6ff]">
                  {group.label}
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
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <h2 className="mb-[25px] text-[32px] font-bold">Domains</h2>

          <div className="grid grid-cols-3 gap-5 max-[1000px]:grid-cols-1">
            {domains.map((domain) => (
              <div
                className="overflow-hidden rounded-xl border border-[#30363d] bg-[#161b22]"
                key={domain.title}
              >
                <div className="flex h-[220px] items-center justify-center bg-[#21262d] text-[#8b949e]">
                  {domain.preview}
                </div>

                <div className="p-[25px]">
                  <h3 className="mb-2.5 text-xl font-bold">{domain.title}</h3>
                  <p className="leading-[1.8] text-[#8b949e]">
                    {domain.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <h2 className="mb-[25px] text-[32px] font-bold">Principles</h2>

          <div className="grid grid-cols-4 gap-5 max-[1000px]:grid-cols-1">
            {principles.map((principle) => (
              <div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-[25px]"
                key={principle.title}
              >
                <h3 className="mb-3 text-xl font-bold">{principle.title}</h3>
                <p className="leading-[1.8] text-[#8b949e]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <div className="rounded-xl border border-[#30363d] bg-[#161b22] p-10">
            <h2 className="mb-[15px] text-2xl font-bold">Current Mission</h2>

            <p className="leading-[2] text-[#8b949e]">
              To build meaningful software, develop creative projects, and
              explore startup opportunities that can scale into impactful
              products. My focus is on learning, building, and continuously
              expanding the range of problems I can solve.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto w-[90%] max-w-[1400px]">
          <h2 className="mb-[25px] text-[32px] font-bold">Now</h2>

          <div className="grid grid-cols-3 gap-5 max-[1000px]:grid-cols-1">
            {nowItems.map((item) => (
              <div
                className="rounded-xl border border-[#30363d] bg-[#161b22] p-[25px]"
                key={item.title}
              >
                <h3 className="mb-3 text-xl font-bold">{item.title}</h3>
                <p className="leading-[1.8] text-[#8b949e]">
                  {item.description}
                </p>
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
