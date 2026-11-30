import { IMAGE_BASE } from "./works";

// Item 3 on the original site is the file named "Group.webp"
const mailerFiles = [
  "1.webp",
  "2.webp",
  "Group.webp",
  "4.webp",
  "5.webp",
  "6.webp",
  "7.webp",
];

export const galleryImages = mailerFiles.map((file, index) => ({
  id: index + 1,
  src: `${IMAGE_BASE}/Mailer/webp/${file}`,
  alt: `Mailer design ${index + 1}`,
}));
