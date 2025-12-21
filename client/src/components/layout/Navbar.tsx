import { Link } from "wouter";
import { Zap } from "lucide-react";
import logo from "@assets/Screenshot 2025-12-15 at 11.04.43 PM.png";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/20">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg overflow-hidden shadow-lg group-hover:scale-105 transition-transform">
              <img src={logo} alt="Zeena Logo" className="w-full h-full object-cover" />
            </div>
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              Zeena
            </span>
        </Link>

        <div className="flex-1 flex items-center justify-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium">
            <Zap className="w-4 h-4 fill-current" />
            <span>Coming Soon</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
        </div>
      </div>
    </nav>
  );
}