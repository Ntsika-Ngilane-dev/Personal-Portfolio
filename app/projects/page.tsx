import prisma from "@/lib/prisma";
import ProjectCard from "@/components/ProjectCard";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { year: "desc" } });
  return (
    <section className="py-16">
      <h1 className="text-3xl font-semibold">Projects</h1>
      <p className="text-white/70 mt-2">Selected work and experiments.</p>
      <div className="grid md:grid-cols-2 gap-6 mt-8">
        {projects.map(p => <ProjectCard key={p.id} project={p} />)}
      </div>
    </section>
  );
}
