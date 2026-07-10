import {
  projectFilters,
  projects,
  type ProjectFilter,
} from "@/app/projects/data/projects";
import type { Variants } from "framer-motion";
import { useState } from "react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.06 } },
};

const filterResults: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut", staggerChildren: 0.1 },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

export default function useProjects() {
  const [selectedFilter, setSelectedFilter] = useState<ProjectFilter>("All");
  const remainingProjects = projects.slice(1);
  const filteredProjects = remainingProjects
    .map((project, index) => ({ project, cardNumber: index + 2 }))
    .filter(
      ({ project }) =>
        selectedFilter === "All" || project.filterCategory === selectedFilter,
    );

  return {
    featuredProject: projects[0],
    filteredProjects,
    projectFilters,
    selectedFilter,
    setSelectedFilter,
    fadeUp,
    filterResults,
    staggerContainer,
    viewport: { once: true, amount: 0.15 },
  };
}
