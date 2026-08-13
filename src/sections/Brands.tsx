import SectionLabel from "../components/SectionLabel";
import Marquee from "../components/Marquee";
import FadeIn from "../components/FadeIn";
import { brands } from "../data/site";

export default function Brands() {
  return (
    <section className="px-6 py-28 md:py-40">
      <div className="mx-auto max-w-[1500px]">
        <SectionLabel className="mb-14 justify-center md:mb-20">
          Trusted by — selected collaborations
        </SectionLabel>
      </div>
      <FadeIn y={24}>
        <Marquee items={brands} speed={46} />
      </FadeIn>
    </section>
  );
}