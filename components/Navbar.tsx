"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/home", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/profile", label: "Profile" },
  { href: "/collaborate", label: "Collaborate" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="flex h-[70px] items-center border-b border-[#30363d]">
      <div className="mx-auto flex w-[90%] max-w-[1300px] items-center justify-between">
        <Link href="/" className="text-[22px] font-bold">
          James Ricarte
        </Link>

        <div className="flex gap-[30px] text-[#8b949e]">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;

            return (
              <Link
                href={link.href}
                className={`transition-colors hover:text-white ${
                  isActive ? "text-white" : ""
                }`}
                aria-current={isActive ? "page" : undefined}
                key={link.href}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
