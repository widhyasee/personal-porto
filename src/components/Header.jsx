import { ArrowRight } from "lucide-react";
import portrait from "../assets/img/portrait.webp";
import { profile } from "../data/profile";

const Header = () => {
  return (
    <section id="home" className="bg-white">
      <div className="shell pt-28 pb-16 sm:pb-24 lg:pt-32 grid gap-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16 items-end">
        <div className="lg:pb-6">
          <p className="rise text-lg font-semibold text-brand">
            {profile.role}
          </p>

          <h1 className="rise mt-4 font-extrabold text-[clamp(3.5rem,2rem+6.6vw,7.75rem)] leading-[0.95] tracking-[-0.045em]">
            Hi, I&rsquo;m
            <br />
            Farid<span className="text-brand-bright">.</span>
          </h1>

          <p className="rise rise-2 mt-8 max-w-[34rem] text-lg sm:text-xl leading-relaxed text-muted">
            I build web interfaces. Right now I&rsquo;m a{" "}
            <span className="font-semibold text-ink">
              {profile.currentRole}
            </span>{" "}
            at{" "}
            <span className="font-semibold text-ink">
              {profile.currentCompany}
            </span>
            .
          </p>

          <div className="rise rise-3 mt-10 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="btn bg-brand text-white hover:bg-deep"
            >
              View my work
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="btn border border-line hover:border-brand hover:text-brand"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* The head rises above the panel, the jacket is clipped by its base */}
        <div className="relative w-full max-w-[26rem] lg:max-w-none mx-auto overflow-hidden rounded-b-[2rem]">
          <div className="absolute inset-x-0 bottom-0 top-[16%] rounded-[2rem] bg-brand-bright" />
          <img
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            width={864}
            height={1016}
            fetchPriority="high"
            className="portrait-in relative block w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default Header;
