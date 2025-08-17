"use client";
import { motion } from "framer-motion";
import AnimatedText from "@/components/AnimatedText";
import ProjectCard from "@/components/ProjectCard";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then(r => r.json());

export default function HomePage() {
  const { data } = useSWR("/api/projects?featured=true", fetcher);
  const projects = data?.projects ?? [];

  return (
    <section className="py-16">
      <div className="mt-10 grid md:grid-cols-2 gap-10 items-center">
        {/* Intro text block */}
        <div>
          <motion.h1
            className="text-4xl md:text-6xl font-bold leading-tight"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Hi, I’m <span className="gradient-text">Ntsika</span> — I ship fast, beautiful, reliable software.
          </motion.h1>

          <div className="mt-6">
            <AnimatedText text="Web apps, mobile, cryptology, and data-driven systems. I love hard problems and clean UX." />
          </div>

          <div className="mt-8 flex gap-3">
            <a className="btn" href="/projects">Explore Projects</a>
            <a className="btn" href="/contact">Hire Me</a>
          </div>

          <p className="mt-6 text-white/70 text-sm">
            Based in Pretoria East, open to remote/hybrid roles.
          </p>
        </div>

        {/* Optional featured project preview (show first project if exists) */}
        {projects.length > 0 && (
          <motion.div
            className="card"
            initial={{ scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="bg-gray-900 dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
              {projects[0].imageUrl && (
                <img
                  src={projects[0].imageUrl}
                  alt={projects[0].title}
                  className="w-full h-48 object-cover"
                />
              )}
              <div className="p-4">
                <h3 className="text-lg font-semibold text-white">{projects[0].title}</h3>
                <p className="mt-2 text-white/70 text-sm">
                  {projects[0].description || "No description available."}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {projects[0].tags?.map((tag: string) => (
                    <span
                      key={tag}
                      className="bg-blue-600 text-white px-2 py-1 rounded-full text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Featured Projects Section */}
      <div className="mt-20">
        <h2 className="text-2xl font-semibold mb-6">Featured Projects</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p: any) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
