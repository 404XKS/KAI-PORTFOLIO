import { createFileRoute } from "@tanstack/react-router";
import KAIApp from "@/components/kai/KAIApp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KAI — Kashika Access Interface" },
      {
        name: "description",
        content:
          "KAI is the Kashika Access Interface — an AI-inspired portfolio operating system exploring intelligent systems, aerospace, astronomy, and creative engineering.",
      },
      { property: "og:title", content: "KAI — Kashika Access Interface" },
      {
        property: "og:description",
        content:
          "An AI-inspired portfolio operating system by Kashika. Projects, principles, and experiments in software, AI and space.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "KAI — Kashika Access Interface" },
      {
        name: "twitter:description",
        content:
          "Boot into KAI — an AI operating system portfolio by Kashika, Class 12 developer building the future.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@200;300;400;500;600&family=JetBrains+Mono:wght@300;400;500&family=Caveat:wght@400;500;600&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <KAIApp />;
}
