import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ImageReveal } from "@/components/animations/image-reveal";
import { AddToCart } from "@/components/shop/add-to-cart";
import { ProductCard } from "@/components/shop/product-card";
import { PageTitle } from "@/components/ui/page-title";
import { TransitionLink } from "@/components/ui/transition-link";
import { getProduct, getProducts } from "@/lib/content";
import { formatPrice } from "@/lib/format";
import { pageMetadata } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getProducts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return pageMetadata(product.name, product.description, `/shop/${product.slug}`, product.images[0].src);
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const others = getProducts().filter((other) => other.id !== product.id);
  const related = [
    ...others.filter((other) => other.category === product.category),
    ...others.filter((other) => other.category !== product.category),
  ].slice(0, 3);

  return (
    <>
      <div className="page-grid gap-y-8 pt-16 md:pt-20">
        <div className="col-span-12 flex flex-col gap-3 md:col-span-7 md:gap-5">
          {product.images.map((image, index) => (
            <div key={image.src} style={{ aspectRatio: Math.max(0.8, image.width / image.height) }}>
              <ImageReveal
                image={image}
                sizes="(min-width: 768px) 58vw, 100vw"
                preload={index === 0}
                className="h-full"
              />
            </div>
          ))}
        </div>
        <div className="col-span-12 md:col-span-4 md:col-start-9">
          <div className="flex flex-col gap-7 md:sticky md:top-20">
            <div>
              <PageTitle
                lines={[product.name]}
                className="text-[clamp(2.25rem,3.9vw,4.5rem)] leading-[0.95] tracking-[-0.05em]"
              />
              <p className="mt-3 text-lead tabular-nums">{formatPrice(product.price)}</p>
            </div>
            <p className="max-w-[40ch] text-lg leading-snug">{product.description}</p>
            <AddToCart product={product} />
            <ul className="border-b border-line">
              {product.details.map((detail) => (
                <li key={detail} className="border-t border-line py-2.5">
                  {detail}
                </li>
              ))}
            </ul>
            <TransitionLink href="/shop" className="ink-link self-start">
              Back to the shop
            </TransitionLink>
          </div>
        </div>
      </div>

      <section className="page-x py-[clamp(5rem,11vw,11rem)]">
        <h2 className="text-title">Also on the shelf</h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:mt-12 md:grid-cols-3 md:gap-x-5">
          {related.map((other) => (
            <li key={other.id} className="max-md:last:hidden">
              <ProductCard product={other} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
