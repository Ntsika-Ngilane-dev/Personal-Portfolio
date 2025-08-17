export default function Footer() {
  return (
    <footer className="border-t border-white/10 mt-24">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-white/60">
        <div className="flex items-center justify-between flex-col md:flex-row gap-4">
          <p>© {new Date().getFullYear()} Ntsika Ngilane — Built with Next.js, Tailwind & Prisma.</p>
          <p>Pretoria East · Open to roles: Web, Mobile, Crypto, Software</p>
        </div>
      </div>
    </footer>
  );
}
