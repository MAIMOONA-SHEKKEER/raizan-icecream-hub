import Container from "@/components/common/Container";
import GlazeFilm from "@/components/common/GlazeFilm";
import MotionSection from "@/components/common/MotionSection";

export default function MilkStory() {
  return <section className="story-milk overflow-hidden"><Container><div className="story-layout py-16 md:py-24"><MotionSection><span className="eyebrow">A LITTLE ICE CREAM WONDER</span><h2 className="hero-title mt-4 text-5xl sm:text-6xl">From milk to <em>magic.</em></h2><p className="mt-6 max-w-md text-lg leading-8 text-stone-600">A swirl of imagination, a touch of strawberry, and a little moment of joy. Follow the story as it unfolds.</p><p className="mt-5 max-w-md text-sm leading-6 text-stone-500">An illustrated story; ingredients and production methods vary by product.</p></MotionSection><GlazeFilm chapter="02-cup" className="story-film" /></div></Container></section>;
}
