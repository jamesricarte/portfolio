import type { Project } from "@/app/projects/data/projects";
import { motion, type Variants } from "framer-motion";

type ProjectCardProps = {
  cardNumber: number;
  featured?: boolean;
  project: Project;
  variants: Variants;
};

export default function ProjectCard({
  cardNumber,
  featured = false,
  project,
  variants,
}: Readonly<ProjectCardProps>) {
  return (
    <motion.article
      className="group overflow-hidden rounded-xl border border-[#30363d] bg-[#161b22]"
      variants={variants}
    >
      <div
        className={`flex items-center justify-center bg-[#21262d] p-8 ${
          featured
            ? "h-[450px] max-[900px]:h-[280px]"
            : "h-[230px]"
        }`}
      >
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[#30363d] bg-[#161b22] text-3xl font-bold text-[#58a6ff] transition-transform group-hover:scale-105">
          {String(cardNumber).padStart(2, "0")}
        </div>
      </div>
      <div className="p-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#58a6ff]">
          {project.category}
        </p>
        <h2 className="mb-3 text-xl font-bold">{project.name}</h2>
        <p className="mb-5 leading-[1.7] text-[#8b949e]">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              className="rounded-full bg-[#21262d] px-3 py-1.5 text-xs"
              key={tag}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
