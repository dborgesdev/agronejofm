import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "../components/sections/HeroSection";
import { PlayerSection } from "../components/sections/PlayerSection";
import { AudioExperienceSection } from "../components/sections/AudioExperienceSection";
import { LiveRadioSection } from "../components/sections/LiveRadioSection";
import { MomentsGridSection } from "../components/sections/MomentsGridSection";
import { AppEcosystemSection } from "../components/sections/AppEcosystemSection";
import { ConversionBannerSection } from "../components/sections/ConversionBannerSection";
import { FooterSection } from "../components/sections/FooterSection";
import { CopyrightBar } from "../components/sections/CopyrightBar";
import { Navbar } from "@/components/sections/Navbar";

const siteUrl = "https://www.agronejofm.com.br/";
const logoUrl = `${siteUrl}agronejofm-logo.webp`;
const ogImageUrl = `${siteUrl}agronejofm-og.jpg`;

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    links: [{ rel: "canonical", href: siteUrl }],
    meta: [
      { title: "Agronejo FM | A voz do agro, o som do Brasil" },
      {
        name: "description",
        content:
          "Ouça a Agronejo FM ao vivo. A voz do agro, o som do Brasil. Modão, sertanejo raiz e sertanejo universitário.",
      },
      {
        name: "keywords",
        content:
          "rádio sertaneja, agronejo fm ao vivo, modão de viola, sertanejo universitário, ouvir rádio online, sertanejo 24 horas",
      },

      /* Open Graph */
      { property: "og:title", content: "Agronejo FM — A voz do agro, o som do Brasil" },
      {
        property: "og:description",
        content:
          "Agronejo FM, a voz do agro, o som do Brasil. Ouça a rádio sertaneja ao vivo.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: siteUrl },
      { property: "og:image", content: ogImageUrl },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Logotipo Agronejo FM" },

      /* Twitter Cards */
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Agronejo FM | A voz do agro, o som do Brasil" },
      {
        name: "twitter:description",
        content:
          "Ouça a Agronejo FM ao vivo. A voz do agro, o som do Brasil.",
      },
      { name: "twitter:image", content: ogImageUrl },
      { name: "twitter:image:alt", content: "Logotipo Agronejo FM" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "RadioStation",
              "@id": `${siteUrl}#station`,
              name: "Agronejo FM",
              url: siteUrl,
              logo: logoUrl,
              image: logoUrl,
              description: "A voz do agro, o som do Brasil",
              genre: ["Sertanejo", "Modão", "Sertanejo Universitário"],
              broadcaster: {
                "@type": "Organization",
                name: "Agronejo FM",
              },
              sameAs: [],
            },
            {
              "@type": "WebSite",
              "@id": `${siteUrl}#website`,
              name: "Agronejo FM",
              url: siteUrl,
              description: "A voz do agro, o som do Brasil",
              publisher: {
                "@id": `${siteUrl}#station`,
              },
              copyrightHolder: {
                "@type": "Organization",
                name: "Agronejo FM",
              },
              creator: {
                "@type": "Organization",
                name: "Smart Local",
                url: "https://smartlocal.com.br",
              },
            },
          ],
        }),
      },
    ],
  }),
});

function Index() {
  return (
    <div className="bg-coffee-dark text-cream">
      <Navbar />
      <main>
        <HeroSection />
        <PlayerSection />
        <AudioExperienceSection />
        <LiveRadioSection />
        <MomentsGridSection />
        <AppEcosystemSection />
        <ConversionBannerSection />
      </main>
      <FooterSection />
      <CopyrightBar />
    </div>
  );
}
