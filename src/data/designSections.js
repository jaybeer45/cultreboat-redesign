import { IMAGE_BASE } from "./works";

// Helper to build a full image URL from a file name
const designImage = (file) => `${IMAGE_BASE}/Design/webp/${file}`;

export const designSections = [
  {
    id: "brand-identity",
    title: "Brand Identity Design",
    tags: ["Tone of Voice"],
    images: [
      {
        src: designImage("Design-image1.webp"),
        alt: "Traditional Fashion Design",
      },
      { src: designImage("Design-image2.webp"), alt: "Gurorganic Campaign" },
      { src: designImage("Design-image3-1.webp"), alt: "Fashion Photography" },
    ],
  },
  {
    id: "creative-direction",
    title: "Creative Direction and Strategy",
    tags: ["Brand Positioning"],
    images: [
      { src: designImage("Design-image4-1.webp"), alt: "Kalki Fashion" },
      { src: designImage("img28.webp"), alt: "Product Photography" },
    ],
  },
  {
    id: "visual-vocabulary",
    title: "Visual Vocabulary",
    tags: ["Exhibition Guidelines"],
    images: [
      { src: designImage("D_img1.webp"), alt: "Visual Vocabulary Design 1" },
      { src: designImage("D_img2.webp"), alt: "Visual Vocabulary Design 2" },
    ],
  },
  {
    id: "print-digital",
    title: "Print and Digital Design",
    tags: ["Collaterals"],
    images: [
      { src: designImage("print_1.webp"), alt: "Print Design 1" },
      { src: designImage("print_2.webp"), alt: "Print Design 2" },
    ],
  },
];
