import { Footer } from "@/components/layout/footer";

/** Everything except the index, which is a full screen on its own. */
export default function PagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Footer />
    </>
  );
}
