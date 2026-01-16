import { Hero } from "@/components/Hero";
import { Container } from "@/components/Container";
import { SearchBoxFH } from "@/components/SearchBoxFH";
import { EmailCapture } from "@/components/EmailCapture";
import { SeoLinks } from "@/components/SeoLinks";

export default function Home() {
  return (
    <main>
      <Hero />

       <div id="buscar" className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 ">
          <SearchBoxFH />
        </div>
      <Container>
        {/* Buscador principal */}
        

        {/* Captura de emails */}
        <div className="mt-8">
          <EmailCapture source="home" />
        </div>

        {/* Enlaces SEO */}
        <SeoLinks />
      </Container>
    </main>
  );
}
