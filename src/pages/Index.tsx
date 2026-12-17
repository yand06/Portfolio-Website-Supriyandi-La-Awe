import { TopBar } from "@/components/TopBar";
import { ProfileCard } from "@/components/ProfileCard";
import { StatsBar } from "@/components/StatsBar";
import { AboutMe } from "@/components/AboutMe";
import { ProjectList } from "@/components/ProjectList";
import { ProductList } from "@/components/ProductList";
import { TestimonialList } from "@/components/TestimonialList";
import { CallToAction } from "@/components/CallToAction";
import { Footer } from "@/components/Footer";
import type { Project } from "@/types";
import { profile, products, testimonials } from "@/data";

interface IndexProps {
  projects: Project[];
}

const Index = ({ projects }: IndexProps) => {
  const visibleProducts = products.filter(
    (product) =>
      product.title.trim().toLowerCase() !== "coming soon" &&
      Boolean(product.link) &&
      product.link !== "#",
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <TopBar />

      <main className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        {/* Hero Section */}
        <section id="home" className="relative pt-28 pb-16 md:pt-32">
          <ProfileCard profile={profile} />
        </section>

        {/* Stats Bar */}
        <StatsBar />

        {/* About Section */}
        <AboutMe />

        {/* Projects Section */}
        <ProjectList projects={projects} />

        {/* Products Section */}
        {visibleProducts.length > 0 && (
          <ProductList products={visibleProducts} />
        )}

        {/* Testimonials Section */}
        <TestimonialList testimonials={testimonials} />

        {/* Call to Action */}
        <CallToAction email={profile.email} />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
