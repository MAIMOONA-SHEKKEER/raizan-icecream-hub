"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type ProductCardProps = {
  index?: number;
  slug: string;
  name: string;
  category: string;
  description: string;
  image: string;
  flavorsAvailable?: string[];
};

const ProductCard = ({
  index = 0,
  slug,
  name,
  category,
  description,
  image,
  flavorsAvailable = [],
}: ProductCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.42) }}
      className="group overflow-hidden rounded-3xl border border-white bg-white shadow-[0_12px_35px_rgba(99,54,55,0.08)]"
    >
      <div className="relative h-44 w-full bg-pink-50 sm:h-52">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
        />
      </div>

      <div className="p-4 sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-3">
          <span className="rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-medium text-zinc-600 sm:text-xs">
            {category}
          </span>
         
        </div>

        <h3 className="text-lg font-bold text-zinc-900 sm:text-xl">{name}</h3>

        <p className="mt-2 text-sm leading-6 text-zinc-600">{description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {flavorsAvailable.slice(0, 3).map((flavor) => (
            <span
              key={flavor}
              className="rounded-full bg-pink-50 px-3 py-1 text-[11px] font-medium text-pink-700 sm:text-xs"
            >
              {flavor}
            </span>
          ))}
        </div>

        <Link
          href={`/menu/${slug}`}
          className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-pink-600 sm:w-auto"
        >
          View Full Details
        </Link>
      </div>
    </motion.div>
  );
};

export default ProductCard;
