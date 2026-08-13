import { useState } from "react";
import type { FormEvent } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import SectionLabel from "../components/SectionLabel";
import RevealText from "../components/RevealText";
import FadeIn from "../components/FadeIn";

const fields: {
  name: string;
  label: string;
  type: string;
  required?: boolean;
  offset?: boolean;
}[] = [
  { name: "name", label: "Name", type: "text", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "project", label: "Project", type: "text", required: true },
  { name: "budget", label: "Budget", type: "text", offset: true },
];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="px-6 py-32 md:px-12 md:py-48">
      <div className="mx-auto max-w-[1200px]">
        <SectionLabel className="mb-14">Contact</SectionLabel>

        <RevealText
          as="h2"
          text="Let's Tell Your Story"
          className="mb-20 max-w-5xl font-serif text-[clamp(2.6rem,7vw,6.5rem)] font-light leading-[1.02] tracking-[-0.01em] text-paper md:mb-32"
          stagger={0.07}
        />

        {sent ? (
          <FadeIn>
            <div className="max-w-xl">
              <p className="font-serif text-3xl font-light italic text-paper md:text-4xl">
                Thank you — your story is in good hands.
              </p>
              <p className="mt-6 text-sm font-light leading-relaxed text-neutral-500">
                I reply to every inquiry within 24 hours. In the meantime, the
                coffee is being poured on my side.
              </p>
            </div>
          </FadeIn>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-x-16 gap-y-14 md:grid-cols-2">
            {fields.map((field) => (
              <div
                key={field.name}
                className={field.offset ? "md:translate-y-16" : ""}
              >
                <label
                  htmlFor={field.name}
                  className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.35em] text-mist"
                >
                  {field.label}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  required={field.required}
                  placeholder={
                    field.name === "budget" ? "Indicate a range — or 'let's talk'" : ""
                  }
                  className="w-full border-b border-line bg-transparent pb-4 text-lg font-light text-paper transition-colors duration-500 placeholder:text-neutral-700 focus:border-paper focus:outline-none"
                />
              </div>
            ))}

            <div className="md:col-span-2">
              <label
                htmlFor="message"
                className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.35em] text-mist"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                placeholder="Tell me about the film you're trying to make..."
                className="w-full resize-none border-b border-line bg-transparent pb-4 text-lg font-light leading-relaxed text-paper transition-colors duration-500 placeholder:text-neutral-700 focus:border-paper focus:outline-none"
              />
            </div>

            <div className="md:col-span-2 md:mt-10">
              <button
                type="submit"
                className="group inline-flex items-center gap-4 rounded-full bg-paper px-10 py-5 text-[12px] font-bold uppercase tracking-[0.25em] text-ink transition-all duration-500 hover:scale-[1.03] hover:bg-white md:px-14"
              >
                Send Inquiry
                <FiArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
              <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.3em] text-neutral-600">
                Currently booking for Q3 2026 — worldwide
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}