import { createFileRoute } from "@tanstack/react-router";
import { roles } from "../data/portfolio";
import { Nav } from "../components/site/Nav";
import { Hero } from "../components/site/Hero";
import { About, MarqueeBands } from "../components/site/About";
import { Work } from "../components/site/Work";
import { Reports } from "../components/site/Reports";
import { Testimonials } from "../components/site/Testimonials";
import { Capabilities } from "../components/site/Capabilities";
import { TrackRecord } from "../components/TrackRecord";
import { Affiliations, Recognition } from "../components/site/Recognition";
import { Contact } from "../components/site/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Paul Femi-Adejobi | Tech Consultant (Data & AI), Lagos" },
      {
        name: "description",
        content:
          "Data, AI and technology consulting portfolio: Power BI, SQL, Python, and AI automation projects by Paul Femi-Adejobi, Lagos, Nigeria.",
      },
      { property: "og:title", content: "Paul Femi-Adejobi | Tech Consultant (Data & AI)" },
      {
        property: "og:description",
        content:
          "Selected analytics, AI-readiness and strategy work, experience, certifications and awards. Lagos-based, working worldwide.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <MarqueeBands />
        <About />
        <Work />
        <Reports />
        <Capabilities />
        <TrackRecord roles={roles} />
        <Testimonials />
        <Recognition />
        <Affiliations />
        <Contact />
      </main>
    </>
  );
}
