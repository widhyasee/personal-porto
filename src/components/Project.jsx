import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "../data/projects";
import SectionHeading from "./ui/SectionHeading";

const Project = () => {
  return (
    <section id="projects" className="py-20 sm:py-28 bg-mist">
      <div className="shell">
        <SectionHeading
          title="Selected work"
          description="A selection of projects I have worked on."
        />

        <div className="space-y-16 lg:space-y-24">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group grid gap-8 lg:gap-14 items-center lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:even:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)]"
            >
              <div
                className="overflow-hidden rounded-3xl px-5 pt-5 sm:px-10 sm:pt-10 lg:group-even:order-last"
                style={{ backgroundColor: project.backdrop }}
              >
                <img
                  src={project.image}
                  alt={`Home page of ${project.title}`}
                  width={project.imageSize[0]}
                  height={project.imageSize[1]}
                  className="drift-up block w-full h-auto rounded-t-xl"
                  loading="lazy"
                />
              </div>

              <div>
                <p className="font-semibold text-brand">{project.role}</p>
                <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] leading-tight">
                  {project.title}
                </h3>
                <p className="mt-4 text-muted leading-relaxed">
                  {project.description}
                </p>
                <p className="mt-4 text-muted">
                  Built with{" "}
                  <span className="font-semibold text-ink">
                    {project.tech.join(", ")}
                  </span>
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn bg-brand text-white hover:bg-deep"
                    >
                      Live demo
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn border border-line bg-white hover:border-brand hover:text-brand"
                    >
                      <Github size={18} aria-hidden="true" />
                      Source code
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
