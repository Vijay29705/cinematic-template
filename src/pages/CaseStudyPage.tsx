import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { getProject, nextProject } from "../data/projects";
import SectionLabel from "../components/SectionLabel";
import RevealText from "../components/RevealText";
import FadeIn from "../components/FadeIn";
import ParallaxImage from "../components/ParallaxImage";
import FilmPlayer from "../components/FilmPlayer";
import Footer from "../sections/Footer";

export default function CaseStudyPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProject(slug) : undefined;

  useEffect(() => {
    if (project) document.title = `${project.title} — Christoph Malik`;
    return () => {
      document.title = "Christoph Malik — Cinematographer & Visual Storyteller";
    };
  }, [project]);

  if (!project) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-6 bg-ink">
        <p className="font-serif text-2xl font-light italic text-paper">
          This reel has gone quiet.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-paper"
        >
          <FiArrowLeft className="h-4 w-4" /> Back to the work
        </Link>
      </div>
    );
  }

  const next = nextProject(project.slug);

  return (
    <main className="bg-ink">
      <section className="relative flex min-h-svh flex-col justify-end overflow-hidden">
        <ParallaxImage
          src={project.hero}
          alt={project.title}
          eager
          className="absolute inset-0 h-full w-full"
          speed={4}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />

        <div className="relative z-10 px-6 pb-16 pt-40 md:px-12 md:pb-24">
          <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.45em] text-mist">
            Case Study {project.index} — {project.year}
          </p>
          <h1 className="max-w-5xl font-serif text-[clamp(2.8rem,7.5vw,7rem)] font-light leading-[0.98] tracking-[-0.01em] text-paper">
            {project.title}
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-3 text-[11px] font-medium uppercase tracking-[0.3em] text-neutral-400">
            <span>{project.category}</span>
            <span className="hidden h-1 w-1 rounded-full bg-paper/30 md:block" />
            <span>{project.duration}</span>
            <span className="hidden h-1 w-1 rounded-full bg-paper/30 md:block" />
            <span>{project.camera}</span>
          </div>
        </div>
      </section>

      <section className="px-6 py-28 md:px-12 md:py-44">
        <div className="mx-auto max-w-[1200px]">
          <RevealText
            as="p"
            text={project.summary}
            className="mb-28 max-w-4xl font-serif text-[clamp(1.8rem,4vw,3.2rem)] font-light leading-[1.25] text-paper md:mb-40"
            stagger={0.04}
          />

          <div className="grid gap-20 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-5">
              <div className="md:sticky md:top-32">
                <SectionLabel className="mb-8">Challenge</SectionLabel>
                <p className="max-w-sm text-sm font-light leading-[1.9] text-neutral-400">
                  {project.challenge}
                </p>
              </div>
            </div>

            <div className="md:col-span-6 md:col-start-7">
              <SectionLabel className="mb-8">Creative process</SectionLabel>
              <div>
                {project.process.map((step, j) => (
                  <FadeIn key={j} delay={j * 0.05}>
                    <p className="border-b border-line py-7 text-sm font-light leading-[1.9] text-neutral-400">
                      <span className="mr-4 font-serif text-xl font-light italic text-paper/60">
                        {String(j + 1).padStart(2, "0")}
                      </span>
                      {step}
                    </p>
                  </FadeIn>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-28 md:px-12 md:pb-44">
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel className="mb-12">Behind the scenes</SectionLabel>
          <div className="grid gap-8 md:grid-cols-2 md:gap-10">
            {project.bts.map((bts, j) => (
              <FadeIn key={j} delay={j * 0.1}>
                <ParallaxImage
                  src={bts.src}
                  alt={bts.caption}
                  className={`aspect-[16/10] w-full ${j % 2 === 1 ? "md:mt-24" : ""}`}
                />
                <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.3em] text-mist">
                  {bts.caption}
                </p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-28 md:px-12 md:pb-44">
        <div className="mx-auto max-w-[1400px]">
          <FadeIn>
            <blockquote className="mx-auto max-w-4xl text-center">
              <p className="font-serif text-[clamp(1.8rem,4.5vw,3.6rem)] font-light italic leading-[1.25] text-paper">
                “{project.quote}”
              </p>
              <footer className="mt-8 text-[10px] font-semibold uppercase tracking-[0.35em] text-mist">
                {project.quoteBy}
              </footer>
            </blockquote>
          </FadeIn>
        </div>
      </section>

      <section className="px-6 pb-28 md:px-12 md:pb-44">
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel className="mb-12">The final film</SectionLabel>
          <FadeIn>
            <FilmPlayer
              src={project.video}
              poster={project.hero}
              title={`${project.title} — Full Excerpt`}
            />
          </FadeIn>
        </div>
      </section>

      <section className="px-6 pb-32 md:px-12 md:pb-44">
        <div className="mx-auto grid gap-16 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <SectionLabel className="mb-8">Credits</SectionLabel>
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

          <div className="md:col-span-6 md:col-start-7">
            <SectionLabel className="mb-8">Roles</SectionLabel>
            <div>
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

            <div className="mt-16 flex flex-col gap-4 border-t border-line pt-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-mist">
                Next film
              </p>
              <Link
                to={`/film/${next.slug}`}
                className="group flex items-center justify-between gap-6"
              >
                <span className="font-serif text-3xl font-light italic text-paper transition-colors duration-500 group-hover:text-paper/60 md:text-4xl">
                  {next.title}
                </span>
                <FiArrowUpRight className="h-6 w-6 shrink-0 text-paper transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
              </Link>
            </div>

            <Link
              to="/"
              className="mt-12 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-paper/70 transition-colors hover:text-paper"
            >
              <FiArrowLeft className="h-4 w-4" />
              Back to all work
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}