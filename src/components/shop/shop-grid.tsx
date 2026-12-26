"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ProductCard } from "@/components/shop/product-card";
import { FilterBar } from "@/components/ui/filter-bar";
import { productCategories } from "@/data/products";
import type { Product, ProductCategory } from "@/types";

type Filter = "All" | ProductCategory;

export function ShopGrid({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = filter === "All" ? products : products.filter((p) => p.category === filter);

  const options = [
    { value: "All" as Filter, count: products.length },
    ...productCategories.map((category) => ({
      value: category as Filter,
      count: products.filter((p) => p.category === category).length,
    })),
  ];

  return (
    <div className="page-x">
      <FilterBar label="Filter products by category" options={options} value={filter} onChange={setFilter} />
      <p className="sr-only" role="status">
        {shown.length} {shown.length === 1 ? "product" : "products"} shown
      </p>
      <motion.ul
        layout
        className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:mt-12 md:gap-x-5 md:gap-y-16 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((product, index) => (
            <motion.li
              key={product.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard product={product} eager={index < 3} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
