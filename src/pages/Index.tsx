import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Solutions from "@/components/Solutions";
import Approach from "@/components/Approach";
import Services from "@/components/Services";
import Blog from "@/components/Blog";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Solutions />
      <Approach />
      <Services />
      <Blog />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
