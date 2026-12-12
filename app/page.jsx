import { Navbar } from "../src/components/Navbar";
import { ProductExperience } from "../src/components/ProductExperience";
import { Details, Faq, Launch, Specs } from "../src/components/Sections";
import { Footer } from "../src/components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <ProductExperience />
        <Specs />
        <Details />
        <Faq />
        <Launch />
      </main>
      <Footer />
    </>
  );
}
