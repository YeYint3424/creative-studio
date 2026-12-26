import { LocalTime } from "@/components/layout/local-time";
import { TransitionLink } from "@/components/ui/transition-link";
import { about } from "@/data/about";
import { archive, navigation, socials } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="bg-ink pt-[clamp(4rem,9vw,9rem)] pb-5 text-paper">
      <div className="page-grid gap-y-12">
        <p className="col-span-12 text-lead lg:col-span-5">{about.availability}.</p>
        <nav aria-label="Footer" className="col-span-6 md:col-span-4 lg:col-span-2 lg:col-start-8">
          <ul>
            {[archive, ...navigation].map((item) => (
              <li key={item.href}>
                <TransitionLink
                  href={item.href}
                  className="inline-block py-1.5 hover:opacity-60"
                >
                  {item.label}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="col-span-6 md:col-span-4 lg:col-span-2">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="inline-block py-1.5 hover:opacity-60"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="col-span-12 py-1.5 md:col-span-4 lg:col-span-1 lg:whitespace-nowrap lg:justify-self-end lg:text-right">
          Lyon <LocalTime timeZone={about.timeZone} />
        </p>
      </div>
      <div className="page-x mt-[clamp(4rem,10vw,10rem)]">
        {/* Sized so the address spans the viewport at any width. */}
        <a
          href={`mailto:${about.email}`}
          className="block text-[calc((100vw-2*var(--pad))*0.099)] leading-none font-medium tracking-[-0.06em] whitespace-nowrap transition-[letter-spacing] duration-700 ease-swift hover:tracking-[-0.068em]"
        >
          {about.email}
        </a>
        <p className="mt-6 text-sm text-paper/60">© 2026 {about.name}. A fictional studio.</p>
      </div>
    </footer>
  );
}
