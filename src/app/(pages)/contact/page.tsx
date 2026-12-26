import { ContactForm } from "@/components/contact/contact-form";
import { PageTitle } from "@/components/ui/page-title";
import { about } from "@/data/about";
import { socials } from "@/data/navigation";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Contact",
  `Write to ${about.name} about a project, a print or a typo.`,
  "/contact",
);

export default function ContactPage() {
  return (
    <div className="page-grid gap-y-14 pt-24 pb-[clamp(6rem,12vw,12rem)] md:pt-28">
      <header className="col-span-12">
        <PageTitle lines={["Contact"]} />
      </header>
      <div className="col-span-12 flex flex-col gap-10 md:col-span-4">
        <p className="max-w-[28ch] text-lead">
          Tell me what you make, what you need and when you need it.
        </p>
        <address className="flex flex-col items-start gap-2 text-lg not-italic">
          <a className="ink-link" href={`mailto:${about.email}`}>
            {about.email}
          </a>
          <span>{about.phone}</span>
          <span>{about.location}</span>
        </address>
        <ul className="flex flex-col items-start gap-2 text-lg">
          {socials.map((social) => (
            <li key={social.label}>
              <a className="ink-link" href={social.href} target="_blank" rel="noreferrer">
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="col-span-12 md:col-span-7 md:col-start-6">
        <ContactForm />
      </div>
    </div>
  );
}
