import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "../data/projects";
import SectionLabel from "../components/SectionLabel";
import ParallaxImage from "../components/ParallaxImage";
import FilmPlayer from "../components/FilmPlayer";
import FadeIn from "../components/FadeIn";

export default function CaseStudies() {
  const studies = projects.slice(0, 3);

  return (
    <section id="case-studies" className="px-6 pt-28 md:px-12 md:pt-44">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-20 md:mb-32">
          <SectionLabel className="mb-10">Case Studies</SectionLabel>
          <FadeIn>
            <h2 className="max-w-3xl font-serif text-[clamp(2.2rem,5.6vw,4.8rem)] font-light leading-[1.05] text-paper">
              Behind every frame, a decision.
            </h2>
          </FadeIn>
        </div>

        <div className="flex flex-col gap-40 md:gap-64">
          {studies.map((project, i) => (
            <article
              key={project.slug}
              className="grid gap-14 md:min-h-svh md:grid-cols-12 md:gap-10"
            >
              <div className="md:col-span-5">
                <div className="md:sticky md:top-32">
                  <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.4em] text-mist">
                    Case Study 0{i + 1}
                  </p>
                  <h3 className="font-serif text-[clamp(2.4rem,5vw,4.2rem)] font-light leading-[1.02] text-paper">
                    {project.title}
                  </h3>
                  <div className="mt-8 space-y-2 text-[11px] font-medium uppercase tracking-[0.3em] text-neutral-500">
                    <p>
                      {project.year} — {project.category}
                    </p>
                    <p>{project.duration} — {project.camera}</p>
                  </div>
                  <Link
                    to={`/film/${project.slug}`}
                    className="group mt-10 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-paper"
                  >
                    Read the full study
                    <FiArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              <div className="flex flex-col gap-14 md:col-span-6 md:col-start-7 md:gap-20">
                <FadeIn>
                  <p className="max-w-lg text-lg font-light leading-relaxed text-paper/85 md:text-xl">
                    {project.summary}
                  </p>
                </FadeIn>

                <FadeIn>
                  <SectionLabel className="mb-6">Challenge</SectionLabel>
                  <p className="max-w-xl text-sm font-light leading-[1.9] text-neutral-400">
                    {project.challenge}
                  </p>
                </FadeIn>

                <div>
                  <SectionLabel className="mb-6">Creative process</SectionLabel>
                  <div>
                    {project.process.map((step, j) => (
                      <FadeIn key={j} delay={j * 0.05}>
                        <p className="border-b border-line py-6 text-sm font-light leading-[1.9] text-neutral-400">
                          <span className="mr-4 font-serif text-xl font-light italic text-paper/60">
                            {String(j + 1).padStart(2, "0")}
                          </span>
                          {step}
                        </p>
                      </FadeIn>
                    ))}
                  </div>
                </div>

                <div className="grid gap-6">
                  {project.bts.map((bts, j) => (
                    <FadeIn key={j} delay={j * 0.1}>
                      <ParallaxImage
                        src={bts.src}
                        alt={bts.caption}
                        className="aspect-[16/9] w-full"
                      />
                      <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.3em] text-mist">
                        {bts.caption}
                      </p>
                    </FadeIn>
                  ))}
                </div>

                <FadeIn>
                  <blockquote className="border-l border-paper/25 pl-8">
                    <p className="font-serif text-2xl font-light italic leading-snug text-paper md:text-3xl">
                      “{project.quote}”
                    </p>
                    <footer className="mt-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-mist">
                      {project.quoteBy}
                    </footer>
                  </blockquote>
                </FadeIn>

                <FadeIn>
                  <SectionLabel className="mb-6">The final film</SectionLabel>
                  <FilmPlayer
                    src={project.video}
                    poster={project.hero}
                    title={`${project.title} — Film Excerpt`}
                  />
                </FadeIn>

                <div>
                  <SectionLabel className="mb-6">Credits</SectionLabel>
                  <div>
                    {project.credits.map((credit) => (
                      <div
                        key={credit.role}
                        className="flex items-baseline justify-between border-b border-line py-3"
                      >
                        <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-mist">
                          {credit.role}
                        </span>
                        <span className="text-sm font-medium text-paper/80">
                          {credit.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}