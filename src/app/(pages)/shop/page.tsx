import { ShopGrid } from "@/components/shop/shop-grid";
import { PageTitle } from "@/components/ui/page-title";
import { getProducts } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Shop",
  "Prints, notebooks and a few objects from the studio, made in small editions.",
  "/shop",
  "/images/products/print-lowercase.jpg",
);

export default function ShopPage() {
  return (
    <div className="pb-[clamp(6rem,12vw,12rem)]">
      <header className="page-grid items-end gap-y-6 pt-24 pb-10 md:pt-28 md:pb-16">
        <div className="col-span-12 md:col-span-8">
          <PageTitle lines={["Shop"]} />
        </div>
        <p className="col-span-10 max-w-[30ch] text-lg leading-snug md:col-span-4">
          Prints, notebooks and a few objects from the studio, made in small editions.
        </p>
      </header>
      <ShopGrid products={getProducts()} />
    </div>
  );
}
