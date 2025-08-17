import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const projects = [
    {
      title: "Smart Insulin Manager",
      slug: "smart-insulin-manager",
      description: "BLE-connected insulin pump dashboard with real-time trends, alerts, and bolus tracking.",
      tags: ["Next.js", "TypeScript", "BLE", "Charts"],
      githubUrl: "https://github.com/yourname/smart-insulin-manager",
      liveUrl: null,
      featured: true,
      year: 2025
    },
    {
      title: "Crypto Watch",
      slug: "crypto-watch",
      description: "Minimal crypto price tracker with clean charts and alerts.",
      tags: ["Next.js", "Prisma", "SQLite"],
      githubUrl: "https://github.com/yourname/crypto-watch",
      liveUrl: null,
      featured: true,
      year: 2024
    },
    {
      title: "Capybara Tech Landing",
      slug: "capybara-tech-landing",
      description: "Playful landing page with animations and a custom illustration of a capybara coding with its husky friend.",
      tags: ["React", "Framer Motion", "Tailwind"],
      githubUrl: "https://github.com/yourname/capybara-tech",
      liveUrl: null,
      featured: false,
      year: 2025
    }
  ];

  for (const p of projects) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      create: p,
      update: p
    });
  }
}

main().finally(() => prisma.$disconnect());
