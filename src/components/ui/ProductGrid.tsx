"use client";
import { useState } from "react";
import { flavors } from "@/data/flavors";
import ProductCard from "@/components/ui/ProductCard";
export default function ProductGrid() {
 const [category, setCategory] = useState("All");
 const categories = ["All", ...new Set(flavors.map((product) => product.category))];
 const visible = category === "All" ? flavors : flavors.filter((product) => product.category === category);
 return <><div className="mb-8 flex flex-wrap gap-2" aria-label="Filter products by category">{categories.map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`rounded-full border px-4 py-2 text-sm font-medium transition ${category === item ? "border-pink-700 bg-pink-700 text-white" : "border-stone-200 bg-white text-stone-700 hover:border-pink-400"}`}>{item}</button>)}</div><div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">{visible.map((product) => <ProductCard key={product.id} {...product} />)}</div></>;
}