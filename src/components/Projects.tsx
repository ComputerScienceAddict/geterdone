"use client";

import Image from "next/image";
import Link from "next/link";

const projects = [
  { title: "Reliable Hands", category: "Efficiency", image: "/projects/electrical-work.png" },
  { title: "Pro Handy", category: "Decking, Electrical", image: "/projects/outdoor-light.png" },
  { title: "Quick Fix", category: "Efficiency", image: "/projects/kitchen-faucet-1.png" },
  { title: "Fix Masters", category: "Decking", image: "/projects/sink-1.png" },
  { title: "CCTV installation", category: "Residential", image: "/projects/kitchen-sink-double.png" },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 sm:py-28 bg-slate-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 text-primary-orange font-bold text-xs uppercase tracking-widest mb-4">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16z" clipRule="evenodd" />
            </svg>
            OUR WORK
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900">
            See our recent completed projects
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Link
              key={project.title}
              href="#contact"
              className="group block relative overflow-hidden rounded-2xl aspect-[4/3] bg-slate-200"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-amber-300/90 text-xs font-semibold uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-lg font-bold text-white mt-1 flex items-center gap-2">
                  {project.title}
                  <span className="inline-flex w-6 h-6 rounded bg-white/20 items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                    </svg>
                  </span>
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
