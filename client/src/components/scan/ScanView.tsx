import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ScanLine, X, ShoppingBag, ArrowRight, Sparkles, Shirt, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

// Mock Data
const MOCK_PRODUCT = {
  id: "1",
  name: "Vintage Denim Jacket",
  price: 89.99,
  size: "M",
  image: "https://images.unsplash.com/photo-1551537482-f2096ca37d36?w=400&auto=format&fit=crop&q=60",
  description: "Classic fit, premium denim wash.",
  stock: "In Stock (3 left)"
};

const RECOMMENDATIONS = [
  { id: "2", name: "White Tee", price: 24.99, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&auto=format&fit=crop&q=60" },
  { id: "3", name: "Chino Pants", price: 59.99, image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&auto=format&fit=crop&q=60" },
];

export function ScanView() {
  const [scanning, setScanning] = useState(true);
  const [scannedItem, setScannedItem] = useState<typeof MOCK_PRODUCT | null>(null);
  const [cart, setCart] = useState<typeof MOCK_PRODUCT[]>([]);
  const { toast } = useToast();
  const [showAI, setShowAI] = useState(false);

  // Simulate scanning delay
  useEffect(() => {
    if (scanning) {
      const timer = setTimeout(() => {
        setScanning(false);
        setScannedItem(MOCK_PRODUCT);
        toast({
          title: "Item Scanned!",
          description: "Vintage Denim Jacket added to view.",
        });
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [scanning, toast]);

  const addToCart = () => {
    if (scannedItem) {
      setCart([...cart, scannedItem]);
      setScannedItem(null);
      setScanning(true);
      toast({
        title: "Added to Cart",
        className: "bg-primary text-white border-none"
      });
    }
  };

  return (
    <div className="relative h-screen bg-black text-white overflow-hidden flex flex-col">
      {/* Camera Viewport (Mock) */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=2070&auto=format&fit=crop" 
          className="w-full h-full object-cover opacity-60" 
          alt="Camera Feed" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
      </div>

      {/* Header */}
      <div className="relative z-10 p-4 flex justify-between items-center">
        <Link href="/">
          <Button variant="ghost" size="icon" className="rounded-full bg-black/20 text-white hover:bg-black/40 backdrop-blur-md">
            <X className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-medium">Live Scanner</span>
        </div>
        <div className="relative">
          <Button variant="ghost" size="icon" className="rounded-full bg-black/20 text-white hover:bg-black/40 backdrop-blur-md">
            <ShoppingBag className="w-5 h-5" />
          </Button>
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-primary text-[10px] font-bold rounded-full">
              {cart.length}
            </span>
          )}
        </div>
      </div>

      {/* Scanning Overlay */}
      <AnimatePresence>
        {scanning && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
          >
            <div className="relative w-64 h-64 border-2 border-white/30 rounded-3xl">
              <div className="absolute inset-0 border-2 border-primary rounded-3xl animate-pulse" />
              <ScanLine className="absolute inset-0 m-auto w-full h-full text-primary/20 animate-ping" />
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-primary shadow-[0_0_20px_rgba(139,92,246,0.8)] animate-scan" />
            </div>
            <p className="absolute bottom-32 text-center text-sm font-medium text-white/80">
              Align barcode within frame
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scanned Item Card */}
      <AnimatePresence>
        {scannedItem && (
          <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="absolute bottom-0 left-0 right-0 z-20 bg-background rounded-t-[2rem] p-6 shadow-2xl text-foreground"
          >
            <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-6" />
            
            <div className="flex gap-4 mb-6">
              <div className="w-24 h-32 rounded-xl overflow-hidden bg-muted shrink-0">
                <img src={scannedItem.image} alt={scannedItem.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="font-bold text-xl">{scannedItem.name}</h2>
                    <p className="text-sm text-muted-foreground">{scannedItem.stock}</p>
                  </div>
                  <span className="font-bold text-lg">${scannedItem.price}</span>
                </div>
                
                <div className="flex gap-2 mt-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-md bg-muted text-xs font-medium">Size: {scannedItem.size}</span>
                  <span className="inline-flex items-center px-2 py-1 rounded-md bg-green-100 text-green-700 text-xs font-medium">In Stock</span>
                </div>

                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full mt-2 gap-2 text-primary border-primary/20 hover:bg-primary/5"
                  onClick={() => setShowAI(!showAI)}
                >
                  <Sparkles className="w-4 h-4" />
                  Ask Zeena AI
                </Button>
              </div>
            </div>

            {/* AI Assistant Panel */}
            <AnimatePresence>
              {showAI && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mb-6 overflow-hidden"
                >
                  <div className="bg-secondary/10 p-4 rounded-xl border border-secondary/20">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
                        <Sparkles className="w-3 h-3 text-secondary-foreground" />
                      </div>
                      <span className="font-semibold text-sm">Zeena says:</span>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      This jacket pairs perfectly with a simple white tee. I found 2 matching items nearby in your size!
                    </p>
                    <div className="flex gap-3 overflow-x-auto pb-2">
                      {RECOMMENDATIONS.map(rec => (
                        <div key={rec.id} className="min-w-[100px] bg-background rounded-lg p-2 border border-border shadow-sm">
                          <img src={rec.image} className="w-full h-20 object-cover rounded mb-2" alt={rec.name} />
                          <p className="text-[10px] font-medium truncate">{rec.name}</p>
                          <p className="text-[10px] text-muted-foreground">${rec.price}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 h-12 rounded-xl" onClick={() => setScannedItem(null)}>
                Cancel
              </Button>
              <Button className="flex-[2] h-12 rounded-xl bg-primary hover:bg-primary/90 text-lg shadow-lg shadow-primary/25" onClick={addToCart}>
                Add to Cart
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Action Bar (When nothing scanned) */}
      {!scannedItem && (
        <div className="absolute bottom-8 left-0 right-0 z-10 flex justify-center px-4">
           {cart.length > 0 ? (
             <Link href="/checkout">
              <Button className="w-full max-w-sm h-14 rounded-full bg-white text-black hover:bg-white/90 shadow-xl text-lg font-bold animate-in slide-in-from-bottom-4">
                Pay ${cart.reduce((a, b) => a + b.price, 0).toFixed(2)} <ArrowRight className="ml-2" />
              </Button>
             </Link>
           ) : (
             <p className="text-sm text-white/50 bg-black/40 px-4 py-2 rounded-full backdrop-blur-md">
               Point camera at a barcode to scan
             </p>
           )}
        </div>
      )}

      <style>{`
        @keyframes scan {
          0% { top: 10%; opacity: 0; }
          50% { opacity: 1; }
          100% { top: 90%; opacity: 0; }
        }
        .animate-scan {
          animation: scan 2s linear infinite;
        }
      `}</style>
    </div>
  );
}