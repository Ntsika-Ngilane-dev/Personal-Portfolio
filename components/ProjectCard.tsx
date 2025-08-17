import Link from "next/link";

export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  tags: string[];
  githubUrl?: string | null;
  liveUrl?: string | null;
  featured: boolean;
  year: number;
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="card hover:translate-y-[-2px] transition will-change-transform">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold">{project.title}</h3>
          <p className="text-white/70 mt-1">{project.description}</p>
        </div>
        <span className="badge">{project.year}</span>
      </div>
      <div className="flex flex-wrap gap-2 mt-4">
        {project.tags.map(t => <span key={t} className="badge">{t}</span>)}
      </div>
      <div className="flex gap-3 mt-5">
        {project.githubUrl && <Link href={project.githubUrl} className="link" target="_blank">GitHub</Link>}
        {project.liveUrl && <Link href={project.liveUrl} className="link" target="_blank">Live</Link>}
        <Link href={`/projects#${project.slug}`} className="link">Details</Link>
      </div>
    </div>
  );
}
