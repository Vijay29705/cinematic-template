import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "../data/projects";
import SectionLabel from "../components/SectionLabel";
import ParallaxImage from "../components/ParallaxImage";
import FadeIn from "../components/FadeIn";

export default function FeaturedFilms() {
  return (
    <section id="work" className="px-6 py-28 md:px-12 md:py-44">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-20 flex flex-wrap items-end justify-between gap-8 md:mb-32">
          <div>
            <SectionLabel className="mb-10">Selected work</SectionLabel>
            <FadeIn>
              <h2 className="max-w-3xl font-serif text-[clamp(2.2rem,5.6vw,4.8rem)] font-light leading-[1.05] text-paper">
                Films that needed to be made slowly.
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={0.15}>
            <p className="max-w-xs pb-2 text-sm font-light leading-relaxed text-neutral-500">
              Four stories, four countries, one rule — the camera arrives last
              and leaves first.
            </p>
          </FadeIn>
        </div>

        <div className="flex flex-col gap-28 md:gap-44">
          {projects.map((project, i) => {
            const flip = i % 2 === 1;
            return (
              <FadeIn key={project.slug} className="group">
                <article
                  className={`grid items-center gap-10 md:grid-cols-12 md:gap-8 ${
                    flip ? "md:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <Link
                    to={`/film/${project.slug}`}
                    className="relative block overflow-hidden md:col-span-7"
                    data-cursor="watch"
                    aria-label={`Watch ${project.title}`}
                  >
                    <ParallaxImage
                      src={project.hero}
                      alt={project.title}
                      className="aspect-[16/10]"
                      imgClassName="transition-transform duration-[1800ms] ease-out group-hover:scale-[1.06]"
                    />
                    <span className="absolute left-6 top-6 bg-ink/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-paper backdrop-blur-sm md:left-8 md:top-8">
                      {project.index} — {project.year}
                    </span>
                  </Link>

                  <div className="md:col-span-4 md:col-start-9">
                    <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.4em] text-mist">
                      {project.category}
                    </p>
                    <Link to={`/film/${project.slug}`} className="inline-block">
                      <h3 className="font-serif text-[clamp(2rem,4.2vw,3.6rem)] font-light leading-[1.05] text-paper transition-opacity duration-500 hover:opacity-70">
                        {project.title}
                      </h3>
                    </Link>

                    <div className="mt-8 border-t border-line">
                      {project.roles.map((role) => (
                        <div
                          key={role.role}
                          className="flex items-baseline justify-between border-b border-line py-3"
                        >
                          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-mist">
                            {role.role}
                          </span>
                          <span className="text-sm font-medium text-paper/80">
                            {role.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <p className="mt-8 max-w-sm text-sm font-light leading-relaxed text-neutral-500">
                      {project.summary}
                    </p>

                    <Link
                      to={`/film/${project.slug}`}
                      className="group/cta mt-10 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-paper"
                    >
                      Watch Film
                      <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-paper/25 transition-all duration-500 group-hover/cta:border-paper group-hover/cta:bg-paper group-hover/cta:text-ink">
                        <FiArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}