import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import logo from "@assets/image_1765839694079.png";

import Screenshot_2025_12_15_at_11_04_43_PM from "@assets/Screenshot 2025-12-15 at 11.04.43 PM.png";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/20">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg overflow-hidden shadow-lg group-hover:scale-105 transition-transform">
              <img src={Screenshot_2025_12_15_at_11_04_43_PM} alt="Zeena Logo" className="w-full h-full object-cover ml-[0px] mr-[0px] mt-[0px] mb-[0px] pl-[0px] pr-[0px] pt-[0px] pb-[0px]" />
            </div>
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              Zeena
            </span>
          </a>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/"><a className="text-sm font-medium hover:text-primary transition-colors">Home</a></Link>
          <Link href="#"><a className="text-sm font-medium hover:text-primary transition-colors">How it works</a></Link>
          <Link href="#"><a className="text-sm font-medium hover:text-primary transition-colors">For Retailers</a></Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/scan">
            <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 rounded-full px-6">
              Start Shopping
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}