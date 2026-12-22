import MilkStory from "@/sections/home/MilkStory";
import HeroSection from "@/sections/home/HeroSection";
import PopularFlavors from "@/sections/home/PopularFlavors";
import RefreshmentStory from "@/sections/home/RefreshmentStory";
import WhyChooseUs from "@/sections/home/WhyChooseUs";
import TestimonialSection from "@/sections/home/TestimonialSection";
import CTASection from "@/sections/home/CTASection";
import MotionSection from "@/components/common/MotionSection";
import FlavorLibrary from "@/sections/home/FlavorLibrary";

export default function HomePage() {
  return <><HeroSection /><MilkStory /><PopularFlavors /><RefreshmentStory /><MotionSection><WhyChooseUs /></MotionSection><MotionSection><FlavorLibrary /></MotionSection><MotionSection><TestimonialSection /></MotionSection><MotionSection><CTASection /></MotionSection></>;
}
