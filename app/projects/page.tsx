import Navbar from "@/components/Navbar";
import ProjectsContent from "@/app/projects/components/ProjectsContent";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#0d1117] font-[Arial,Helvetica,sans-serif] text-white">
      <Navbar />
      <ProjectsContent />
    </main>
  );
}
