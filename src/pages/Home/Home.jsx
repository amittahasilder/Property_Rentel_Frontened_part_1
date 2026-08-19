import Hero from "../../components/Hero/Hero";
import FeaturedProperties from "../../components/Properties/FeaturedProperties";

function Home() {
  return (
    <main>

      {/* Hero + Search */}
      <Hero />

      {/* Featured Properties */}
      <FeaturedProperties />

    </main>
  );
}

export default Home;