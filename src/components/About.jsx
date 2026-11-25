import SocialLinks from "./ui/SocialLinks";
import { Download } from "lucide-react";
import { profile } from "../data/profile";

const facts = [
  { label: "Degree", value: "Informatics, Faculty of Computer Science" },
  { label: "University", value: "UPN Veteran Jakarta" },
  { label: "GPA", value: "3.74 / 4.00" },
  {
    label: "Thesis",
    value:
      "NLP-based chatbot on a website, a case study of Uniqkids Autism Clinic",
  },
];

const About = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-mist">
      <div className="shell grid gap-12 lg:gap-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div>
          <h2 className="section-title">
            Building for the web, one project at a time
          </h2>
          <p className="mt-6 max-w-[62ch] text-muted leading-relaxed sm:text-lg sm:leading-relaxed">
            I am a fresh graduate in Informatics from UPN Veteran Jakarta,
            driven by an entrepreneurial mindset and a passion for creative
            problem-solving. With a strong interest in technology, I am
            particularly focused on software development, web development, and
            game development. I thrive on tackling complex challenges and enjoy
            creating innovative solutions through technology.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={profile.cv}
              download="CV_Farid_Widhy_Asee.pdf"
              className="btn bg-deep text-white hover:bg-brand"
            >
              <Download size={18} aria-hidden="true" />
              Download CV
            </a>
            <SocialLinks />
          </div>
        </div>

        <dl className="self-start divide-y divide-line border-y border-line">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 py-4"
            >
              <dt className="text-muted">{fact.label}</dt>
              <dd className="font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default About;
