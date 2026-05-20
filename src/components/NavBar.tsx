"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Leaf, Map, Trophy, Gift } from "lucide-react";

const nav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/challenges", label: "Quests", icon: Leaf },
  { href: "/community", label: "Community", icon: Map },
  { href: "/leaderboard", label: "Ranks", icon: Trophy },
  { href: "/rewards", label: "Rewards", icon: Gift },
];

export default function NavBar() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-lg border-t border-eco-green/10 safe-bottom">
      <div className="max-w-lg mx-auto flex items-center justify-around py-2">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <Link key={item.href} href={item.href} className={`nav-item ${active ? "active" : ""}`}>
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
