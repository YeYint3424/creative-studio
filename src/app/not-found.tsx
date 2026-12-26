import type { Metadata } from "next";
import { PageTitle } from "@/components/ui/page-title";
import { TransitionLink } from "@/components/ui/transition-link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="page-x flex min-h-svh flex-col justify-between pt-24 pb-8 md:pt-28">
      <PageTitle lines={["Not", "here"]} />
      <p className="text-lead">
        This page has moved or never existed.{" "}
        <TransitionLink href="/projects" className="ink-link">
          See the projects
        </TransitionLink>
      </p>
    </div>
  );
}
