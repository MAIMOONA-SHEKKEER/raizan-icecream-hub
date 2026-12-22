import Container from "@/components/common/Container";
import GlazeFilm from "@/components/common/GlazeFilm";
import MotionSection from "@/components/common/MotionSection";
import ProductCard from "@/components/ui/ProductCard";
import { flavors } from "@/data/flavors";

export default function PopularFlavors() {
  return <section className="story-collection overflow-hidden py-16 md:py-24"><Container><div className="story-layout"><MotionSection><span className="eyebrow">THE GLAZE COLLECTION</span><h2 className="hero-title mt-4 text-5xl sm:text-6xl">A little joy in <em>every form.</em></h2><p className="mt-6 max-w-md text-lg leading-8 text-stone-600">From cups and cones to family favourites, there is a GLAZE moment for everyone.</p></MotionSection><GlazeFilm chapter="03-products" className="story-film" /></div><div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">{flavors.filter(product => !["glaze-pops", "glaze-icecubes"].includes(product.slug)).map((product, index) => <ProductCard key={product.id} {...product} index={index} />)}</div></Container></section>;
}
