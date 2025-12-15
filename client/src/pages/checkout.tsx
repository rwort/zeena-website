import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check, ChevronLeft, CreditCard, Apple } from "lucide-react";
import { motion } from "framer-motion";

export function CheckoutPage() {
  const [success, setSuccess] = useState(false);

  const handlePay = () => {
    setSuccess(true);
  };

  if (success) {
    return (
      <div className="min-h-screen bg-primary flex flex-col items-center justify-center p-6 text-white text-center">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 rounded-full bg-white text-primary flex items-center justify-center mb-6 shadow-2xl"
        >
          <Check className="w-12 h-12" strokeWidth={3} />
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-4xl font-bold mb-2"
        >
          Payment Successful!
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-white/80 mb-8"
        >
          Your receipt has been emailed to you.
        </motion.p>
        <Link href="/">
          <Button variant="secondary" size="lg" className="rounded-full px-8 text-primary font-bold">
            Done
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="p-4 flex items-center gap-4 border-b border-border bg-white/50 backdrop-blur-md sticky top-0 z-10">
        <Link href="/scan">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ChevronLeft className="w-6 h-6" />
          </Button>
        </Link>
        <h1 className="text-lg font-bold">Checkout</h1>
      </div>

      <div className="flex-1 p-6 space-y-6">
        <div className="space-y-4">
          <h2 className="font-semibold text-muted-foreground uppercase text-xs tracking-wider">Order Summary</h2>
          {[1].map((_, i) => (
            <div key={i} className="flex gap-4 p-4 bg-card rounded-xl border border-border shadow-sm">
              <div className="w-16 h-20 bg-muted rounded-lg overflow-hidden">
                <img src="https://images.unsplash.com/photo-1551537482-f2096ca37d36?w=200" className="w-full h-full object-cover" alt="Item" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold">Vintage Denim Jacket</h3>
                <p className="text-sm text-muted-foreground">Size: M</p>
                <p className="text-sm font-semibold mt-1">$89.99</p>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h2 className="font-semibold text-muted-foreground uppercase text-xs tracking-wider">Payment Method</h2>
          <div className="grid grid-cols-1 gap-3">
             <button className="flex items-center gap-3 p-4 rounded-xl border-2 border-primary bg-primary/5 text-primary font-medium">
               <Apple className="w-6 h-6 fill-current" />
               Apple Pay
               <div className="ml-auto w-4 h-4 rounded-full bg-primary" />
             </button>
             <button className="flex items-center gap-3 p-4 rounded-xl border border-border bg-card text-foreground font-medium opacity-60">
               <CreditCard className="w-6 h-6" />
               Credit Card
             </button>
          </div>
        </div>

        <div className="pt-6 border-t border-border space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>$89.99</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Tax</span>
            <span>$8.10</span>
          </div>
          <div className="flex justify-between text-xl font-bold pt-2">
            <span>Total</span>
            <span>$98.09</span>
          </div>
        </div>
      </div>

      <div className="p-6 bg-white border-t border-border sticky bottom-0">
        <Button size="lg" className="w-full h-14 rounded-full text-lg shadow-xl shadow-primary/25 bg-black text-white hover:bg-black/90" onClick={handlePay}>
          <Apple className="w-5 h-5 mr-2 mb-1 fill-white" /> Pay with Apple Pay
        </Button>
      </div>
    </div>
  );
}