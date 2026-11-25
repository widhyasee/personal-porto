import { useState, useEffect } from "react";
import { Check, Copy } from "lucide-react";
import SocialLinks from "./ui/SocialLinks";
import { profile } from "../data/profile";

const copyLabels = {
  idle: "Copy email",
  copied: "Copied",
  failed: "Couldn't copy, select it above",
};

const Contact = () => {
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (status === "idle") return;
    const timeout = setTimeout(() => setStatus("idle"), 2500);
    return () => clearTimeout(timeout);
  }, [status]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="bg-deep text-white">
      <div className="shell pt-20 pb-16 sm:pt-28 sm:pb-24">
        <h2 className="section-title">Get in touch</h2>
        <p className="mt-4 text-lg text-on-deep max-w-2xl">
          Have a question or want to work together? Feel free to reach out.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-10 inline-block font-extrabold tracking-[-0.04em] leading-tight text-[clamp(1.6rem,0.4rem+5vw,4.5rem)] text-brand-bright hover:text-white transition-colors duration-200 [overflow-wrap:anywhere]"
        >
          {profile.email}
        </a>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copyEmail}
            className="btn bg-white text-ink hover:bg-brand-bright cursor-pointer"
          >
            {status === "copied" ? (
              <Check size={18} aria-hidden="true" />
            ) : (
              <Copy size={18} aria-hidden="true" />
            )}
            <span aria-live="polite">{copyLabels[status]}</span>
          </button>
          <SocialLinks variant="dark" />
        </div>
      </div>
    </section>
  );
};

export default Contact;
