import { TopBar } from "@/components/TopBar";
import { ProfileCard } from "@/components/ProfileCard";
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
    <div className="min-h-screen">
      <TopBar />

      <main className="container mx-auto px-4 py-8 pb-24 md:pb-8 max-w-4xl">
        {/* Hero Section */}
        <section id="home" className="pt-20 pb-8">
          <ProfileCard profile={profile} />
        </section>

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

      {/* Footer */}
      <div className="container mx-auto px-4 max-w-4xl mb-16">
        <Footer />
      </div>
    </div>
  );
};

export default Index;
