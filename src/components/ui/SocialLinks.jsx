import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../../data/profile";

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/widhyasee",
    icon: Github,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/widhyasee/",
    icon: Linkedin,
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: Mail,
    external: false,
  },
];

const variants = {
  default: "border-line bg-white text-ink hover:border-brand hover:text-brand",
  dark: "border-white/20 text-white hover:border-brand-bright hover:text-brand-bright",
};

const SocialLinks = ({ variant = "default", className = "" }) => {
  return (
    <div className={`flex gap-2 ${className}`}>
      {socialLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.external ? "_blank" : undefined}
          rel={link.external ? "noopener noreferrer" : undefined}
          aria-label={link.label}
          className={`inline-flex items-center justify-center size-12 rounded-xl border transition-colors duration-200 ${variants[variant]}`}
        >
          <link.icon size={20} strokeWidth={1.8} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
};

export default SocialLinks;
