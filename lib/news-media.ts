const images = ["/hero-gate.png", "/hero-campus.jpg", "/hero-conference.jpg"];

export function newsImage(index: number) {
  return images[Math.abs(index) % images.length];
}
