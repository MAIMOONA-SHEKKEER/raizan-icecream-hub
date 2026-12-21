import Container from "@/components/common/Container";
import PageHero from "@/components/common/PageHero";
import ProductGrid from "@/components/ui/ProductGrid";
import MotionSection from "@/components/common/MotionSection";

export default function MenuPage() {
  return (
    <>
      <MotionSection>
        <PageHero
          badge="GLAZE Portfolio"
          title="Explore the Full GLAZE Product Range"
          description="GLAZE is more than a single ice cream. It is a modern frozen dessert brand with multiple product types designed for different tastes, moments, and customer needs."
        />
      </MotionSection>

      <MotionSection delay={0.1}>
        <section className="py-12 md:py-20">
          <Container>
            <ProductGrid />
          </Container>
        </section>
      </MotionSection>
    </>
  );
}
