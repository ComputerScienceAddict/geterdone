"use client";

import Image from "next/image";

const projects = [
  { title: "Outdoor Light Installation", category: "Electrical", image: "/projects/outdoor-light.png", featured: true },
  { title: "Electrical Installation", category: "Electrical", image: "/projects/kitchen-faucet-1.png", featured: false },
  { title: "Sink & Countertop", category: "Plumbing", image: "/projects/sink-1.png", featured: false },
  { title: "Electrical Work", category: "Electrical", image: "/projects/faucet-2.png", featured: false },
  { title: "Sink Repair", category: "Plumbing", image: "/projects/electrical-work.png", featured: false },
  { title: "Double Basin Kitchen Sink", category: "Plumbing", image: "/projects/kitchen-sink-double.png", featured: false },
  { title: "Kitchen Sink Installation", category: "Plumbing", image: "/projects/sink-2.png", featured: false },
];

function ProjectCard({
  project,
  size = "normal",
}: {
  project: (typeof projects)[0];
  size?: "normal" | "large";
}) {
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl bg-slate-100 ${
        size === "large"
          ? "sm:col-span-2 aspect-[21/9] sm:aspect-[16/6]"
          : "aspect-square sm:aspect-[4/3]"
      }`}
    >
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes={size === "large" ? "(max-width: 640px) 100vw, 50vw" : "(max-width: 640px) 100vw, 25vw"}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        unoptimized
      />

      {/* Gradient for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent pointer-events-none" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
        <span className="text-amber-300 text-xs font-semibold uppercase tracking-wider drop-shadow-sm">
          {project.category}
        </span>
        <h3 className="text-base sm:text-lg font-bold text-white mt-1 drop-shadow-md">
          {project.title}
        </h3>
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.featured) ?? projects[0];
  const rest = projects.filter((p) => p.title !== featured.title);

  return (
    <section id="projects" className="py-20 sm:py-28 bg-[#f5f0eb]">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Recent projects
          </h2>
          <p className="mt-1.5 text-slate-600 text-[15px]">
            Real work from real customers
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <ProjectCard project={featured} size="large" />
          {rest.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
