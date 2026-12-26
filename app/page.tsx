import About from "@/components/About";
import Clients from "@/components/Clients";
import Contact from "@/components/Contact";
import Effects from "@/components/Effects";
import Experience from "@/components/Experience";
import Faq from "@/components/Faq";
import FloatingContact from "@/components/FloatingContact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Skills from "@/components/Skills";
import WebHero from "@/components/WebHero";
import WordBand from "@/components/WordBand";
import Work from "@/components/Work";
import { faqs } from "@/data/content";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <WebHero />
        <WordBand words={["Web Development", "Digital Marketing", "WordPress", "Shopify", "Meta Ads", "SEO"]} />
        <About />
        <Services />
        <Work />
        <Skills />
        <Experience />
        <Clients />
        <Process />
        <Faq />
        <WordBand words={["Get In Touch", "Get In Touch", "Get In Touch"]} reverse className="bg-transparent" />
        <Contact />
      </main>
      <Footer />
      <FloatingContact />
      <Effects />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
}
