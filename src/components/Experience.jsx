import SectionHeading from "./ui/SectionHeading";
import Timeline from "./ui/Timeline";

const groups = [
  { key: "work", label: "Work", endpoint: "/data/work.json" },
  {
    key: "organization",
    label: "Organizations",
    endpoint: "/data/organization.json",
  },
  { key: "education", label: "Education", endpoint: "/data/education.json" },
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 sm:py-28 bg-white">
      <div className="shell">
        <SectionHeading title="My background" />

        <div className="space-y-16 lg:space-y-20">
          {groups.map((group) => (
            <div
              key={group.key}
              className="grid gap-5 lg:gap-10 lg:grid-cols-[13rem_minmax(0,1fr)]"
            >
              <h3 className="text-xl font-bold tracking-tight text-brand lg:sticky lg:top-24 self-start lg:pt-6">
                {group.label}
              </h3>
              <Timeline endpoint={group.endpoint} dataKey={group.key} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
