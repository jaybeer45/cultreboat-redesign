import { PenTool, Megaphone, Share2 } from "lucide-react";

// "to" = internal route we rebuilt, "href" = page on the original site
export const services = [
  {
    id: "design",
    number: "01",
    title: "Design",
    description:
      "Brand identity and creative direction, from strategy to finished collaterals.",
    items: [
      "Brand Identity Design",
      "Tone of Voice",
      "Creative Direction & Strategy",
      "Print and Digital Design",
    ],
    icon: PenTool,
    to: "/design",
  },
  {
    id: "pr",
    number: "02",
    title: "PR",
    description:
      "Getting your brand in front of the right media, stylists and influencers.",
    items: [
      "Editorial Calendar",
      "Collaborations",
      "Media and Stylists",
      "Influencers",
    ],
    icon: Megaphone,
    href: "https://www.cultreboat.com/PR",
  },
  {
    id: "social",
    number: "03",
    title: "Social",
    description: "Social media for brands across different industries.",
    items: ["Fashion", "Food", "Realty", "Jewellery"],
    icon: Share2,
    href: "https://www.cultreboat.com/social-scroll",
  },
];
