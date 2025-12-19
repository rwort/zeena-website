import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import heroImage from "@assets/generated_images/pov_scanning_item_in_store.png";
import demoVideo from "@assets/Zeena_Video_Demo_1766154542972.mp4";
import { ArrowRight, ScanLine, Smartphone, Zap, Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function Hero() {
  return (
    <div className="relative min-h-screen pt-24 pb-12 overflow-hidden bg-background">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2" />
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium mb-6">
              <Zap className="w-4 h-4 fill-current" />
              <span>Queue-free shopping is here</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] tracking-tight mb-6">
              Scan. Pay. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary animate-gradient-x">
                Just Go.
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground md:w-3/4 leading-relaxed">Zeena is your AI-powered self-checkout and personal shopping assistant. Skip the lines and checkout instantly with your phone.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button asChild size="lg" className="h-14 px-8 rounded-full text-lg shadow-xl shadow-primary/25 bg-primary hover:bg-primary/90">
              <Link href="/scan">
                Try Demo <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline" size="lg" className="h-14 px-8 rounded-full text-lg border-2 gap-2 group">
                  <Play className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" />
                  Watch Video
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black border-none">
                <DialogHeader className="sr-only">
                  <DialogTitle>Zeena Demo Video</DialogTitle>
                </DialogHeader>
                <div className="relative aspect-video w-full">
                  <video 
                    src={demoVideo} 
                    controls 
                    className="w-full h-full object-contain"
                    playsInline
                  >
                    Your browser does not support the video tag.
                  </video>
                </div>
              </DialogContent>
            </Dialog>
          </motion.div>

          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border/50">
            <div>
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                <ScanLine className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold mb-1">Smart Scan</h3>
              <p className="text-sm text-muted-foreground">Instant barcode recognition</p>
            </div>
            <div>
              <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center mb-3">
                <Smartphone className="w-5 h-5 text-secondary-foreground" />
              </div>
              <h3 className="font-semibold mb-1">Mobile Pay</h3>
              <p className="text-sm text-muted-foreground">Secure & queue-free</p>
            </div>
            <div>
              <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center mb-3">
                <Zap className="w-5 h-5 text-secondary-foreground" />
              </div>
              <h3 className="font-semibold mb-1">AI Assistant</h3>
              <p className="text-sm text-muted-foreground">Personalized picks</p>
            </div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative lg:h-[800px] flex items-center justify-center"
        >
          <div className="relative w-full max-w-[400px] aspect-[9/19] rounded-[3rem] border-8 border-white dark:border-gray-800 shadow-2xl overflow-hidden bg-black ring-1 ring-black/5">
            {/* Mockup Screen */}
            <img 
              src={heroImage} 
              alt="App Interface" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            
            {/* Floating UI Elements Mockup */}
            <div className="absolute bottom-8 left-4 right-4 p-4 glass-card rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-white p-1">
                  <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100&auto=format&fit=crop&q=60" className="w-full h-full object-cover rounded" alt="Product" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">Cotton Tee</h4>
                  <p className="text-xs text-muted-foreground">$24.00</p>
                </div>
                <Button size="sm" className="rounded-full h-8 w-8 p-0 bg-primary">
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}