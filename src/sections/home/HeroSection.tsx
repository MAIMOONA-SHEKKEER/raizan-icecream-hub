import Button from "@/components/common/Button";
import Container from "@/components/common/Container";
import GlazeFilm from "@/components/common/GlazeFilm";
import MotionSection from "@/components/common/MotionSection";

export default function HeroSection() {
  return <section className="story-hero overflow-hidden"><Container><div className="story-layout min-h-[620px] py-12 lg:py-16"><MotionSection className="relative z-10"><span className="eyebrow">A LITTLE MOMENT OF JOY · GLAZE</span><h1 className="hero-title mt-6 max-w-xl text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">From pure delight to <em>pure happiness.</em></h1><p className="mt-6 max-w-lg text-lg leading-8 text-stone-600">Discover the creamy goodness of GLAZE, crafted with care and filled with delicious moments.</p><div className="mt-9 flex flex-wrap gap-3"><Button href="/menu">Explore Our Products</Button><Button href="/about" variant="secondary">Discover Our Story</Button></div><p className="mt-10 text-sm font-medium tracking-wide text-stone-500">Made for sharing. Made for smiles.</p></MotionSection><GlazeFilm chapter="01-cone" className="story-film" /></div></Container></section>;
}
