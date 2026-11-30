import { IMAGE_BASE } from './works'

// Logos live at /brands/png/1.png ... /brands/png/14.png on the original site
export const clientLogos = Array.from({ length: 14 }, (_, index) => ({
  id: index + 1,
  src: `${IMAGE_BASE}/brands/png/${index + 1}.png`,
}))