import { ImageReveal } from "@/components/animations/image-reveal";
import { PageTitle } from "@/components/ui/page-title";
import { SectionHeading } from "@/components/ui/section-heading";
import { TransitionLink } from "@/components/ui/transition-link";
import { about } from "@/data/about";
import { socials } from "@/data/navigation";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("About", about.introduction, "/about", about.portrait.src);

export default function AboutPage() {
  return (
    <>
      <section className="page-grid items-end gap-y-10 pt-24 md:pt-28">
        <div className="relative z-10 col-span-12 text-paper mix-blend-difference md:col-start-1 md:row-start-1 md:self-start">
          <PageTitle lines={["Odile", <span key="renn" className="md:pl-[17vw]">Renn</span>]} />
        </div>
        <ImageReveal
          image={about.portrait}
          sizes="(min-width: 768px) 42vw, 84vw"
          preload
          parallax
          className="col-span-10 col-start-3 aspect-4/5 md:col-span-5 md:col-start-6 md:row-start-1 md:mt-[5vw]"
          imageClassName="grayscale contrast-125"
        />
        <p className="col-span-12 max-w-[30ch] text-lg leading-snug md:col-span-3 md:col-start-1 md:row-start-1">
          {about.introduction}
        </p>
      </section>

      <section className="page-grid gap-y-10 py-[clamp(5rem,11vw,11rem)]">
        <h2 className="col-span-12 text-lead md:col-span-4">Biography</h2>
        <div className="col-span-12 flex max-w-[38ch] flex-col gap-[1em] text-lead md:col-span-8 md:max-w-[46ch]">
          {about.biography.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="bg-ink py-[clamp(5rem,10vw,10rem)] text-paper">
        <SectionHeading className="page-x">How I work</SectionHeading>
        <div className="mt-[clamp(3rem,7vw,7rem)] flex flex-col gap-[clamp(3rem,6vw,6rem)]">
          {about.philosophy.map((item, index) => (
            <div key={item.title} className="page-grid gap-y-3">
              <div
                className={`col-span-12 md:col-span-6 ${["md:col-start-1", "md:col-start-4", "md:col-start-7"][index % 3]}`}
              >
                <h3 className="text-title">{item.title}</h3>
                <p className="mt-5 max-w-[38ch] text-lg leading-snug text-paper/70">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="page-grid gap-y-14 pt-[clamp(5rem,11vw,11rem)]">
        <div className="col-span-12 md:col-span-7">
          <h2 className="text-title">Services</h2>
          <dl className="mt-8 md:mt-12">
            {about.services.map((service) => (
              <div
                key={service.name}
                className="grid grid-cols-1 gap-x-6 gap-y-1 border-t border-line py-4 sm:grid-cols-[1fr_1.4fr]"
              >
                <dt className="text-lead">{service.name}</dt>
                <dd className="self-center">{service.description}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="col-span-12 md:col-span-4 md:col-start-9">
          <h2 className="text-title">Skills</h2>
          <ul className="mt-8 text-lead md:mt-12">
            {about.skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="page-grid items-end gap-y-12 py-[clamp(5rem,11vw,11rem)]">
        <ImageReveal
          image={about.deskImage}
          sizes="(min-width: 768px) 34vw, 75vw"
          parallax
          className="col-span-9 aspect-3/4 md:col-span-4"
          imageClassName="grayscale"
        />
        <div className="col-span-12 md:col-span-7 md:col-start-6">
          <h2 className="text-title">Experience</h2>
          <ol className="mt-8 md:mt-12">
            {about.experience.map((entry) => (
              <li
                key={entry.period}
                className="grid grid-cols-[1fr_auto] gap-x-6 border-t border-line py-4 last:border-b sm:grid-cols-[8.5rem_1fr_auto]"
              >
                <span className="col-span-2 text-mute tabular-nums sm:col-span-1">{entry.period}</span>
                <span>{entry.role}</span>
                <span className="text-mute">{entry.place}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="page-grid gap-y-8 border-t border-ink py-[clamp(3rem,6vw,6rem)]">
        <h2 className="col-span-12 text-title md:col-span-4 lg:col-span-6">Say hello</h2>
        <address className="col-span-12 flex flex-col items-start gap-2 text-lg not-italic md:col-span-5 lg:col-span-3">
          <a className="ink-link" href={`mailto:${about.email}`}>
            {about.email}
          </a>
          <span>{about.phone}</span>
          <span>{about.location}</span>
          <TransitionLink href="/contact" className="ink-link mt-4">
            Contact form
          </TransitionLink>
        </address>
        <ul className="col-span-12 flex flex-col items-start gap-2 text-lg md:col-span-3">
          {socials.map((social) => (
            <li key={social.label}>
              <a className="ink-link" href={social.href} target="_blank" rel="noreferrer">
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
