import ServiceUi from "../ui/ServiceUi";
import Heading from "../ui/Heading";

export default function Services() {
  const expertiseItems = [
    "Full-Stack Development",
    "Web Applications",
    "Backend & APIs",
    "UI Engineering",
  ];

  const toolBoxItems = [
    "JavaScript / TypeScript",
    "React / Next.js",
    "TanStack Query",
    "Redux / Zustand",
    "PostgreSQL / MongoDB",
    "Prisma",
    "TailwindCSS",
    "GSAP",
  ];

  return (
    <section id="services" className="my-[10%]" aria-label="services">
      <Heading title="services" />
      <div className="space-y-14">
        <ServiceUi
          title="my expertises."
          description="I build complete, scalable web applications—from clean interfaces to reliable backend APIs."
          items={expertiseItems}
        />
        <ServiceUi
          title="my digital tool box."
          description="These are my go-to technologies and frameworks to bring ambitious ideas to reality. I continuously explore modern tools, architecture patterns, and best practices to expand my engineering craft."
          items={toolBoxItems}
        />
      </div>
    </section>
  );
}
