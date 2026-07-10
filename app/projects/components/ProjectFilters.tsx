import type { ProjectFilter } from "@/app/projects/data/projects";

type ProjectFiltersProps = {
  filters: ProjectFilter[];
  selectedFilter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
};

export default function ProjectFilters({
  filters,
  selectedFilter,
  onFilterChange,
}: Readonly<ProjectFiltersProps>) {
  return (
    <div aria-label="Filter projects" className="flex flex-wrap gap-2" role="group">
      {filters.map((filter) => {
        const isSelected = filter === selectedFilter;

        return (
          <button
            aria-pressed={isSelected}
            className={`cursor-pointer rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors ${
              isSelected
                ? "border-[#238636] bg-[#238636] text-white"
                : "border-[#30363d] bg-[#161b22] text-[#8b949e] hover:border-[#58a6ff] hover:text-white"
            }`}
            key={filter}
            onClick={() => onFilterChange(filter)}
            type="button"
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}
