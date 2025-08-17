"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/30 bg-black/20 border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-lg font-semibold gradient-text">Ntsika.dev</Link>
        <div className="flex gap-6 text-sm">
          {links.map(l => (
            <Link key={l.href} href={l.href} className={pathname === l.href ? "opacity-100" : "opacity-70"}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
