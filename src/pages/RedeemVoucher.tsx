import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";
import { useVouchers } from "@/lib/vouchers";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Gift, Ticket, CheckCircle, Sparkles } from "lucide-react";

const RedeemVoucher = () => {
  const { user, isAuthenticated, addBalance } = useAuth();
  const { redeemVoucher, getAvailableVouchers } = useVouchers();
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [redeemed, setRedeemed] = useState<{ amount: number } | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: "/redeem-voucher" } });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated || !user) return null;

  const availableVouchers = getAvailableVouchers();

  const handleRedeem = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!code.trim()) {
      toast.error("Please enter a voucher code");
      return;
    }

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API call
    
    const result = redeemVoucher(code.trim());
    setLoading(false);

    if (result.success && result.amount) {
      addBalance(result.amount);
      setRedeemed({ amount: result.amount });
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  };

  if (redeemed) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 max-w-md text-center">
          <div className="animate-scale-in">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold mb-4">Voucher Redeemed!</h1>
            <p className="text-muted-foreground mb-2">You've added</p>
            <p className="text-5xl font-bold text-primary mb-6">${redeemed.amount.toFixed(2)}</p>
            <p className="text-muted-foreground mb-8">to your wallet balance</p>
            
            <div className="space-y-3">
              <Button onClick={() => navigate("/wallet")} className="w-full h-12 rounded-xl">
                View Wallet
              </Button>
              <Button variant="outline" onClick={() => { setRedeemed(null); setCode(""); }} className="w-full h-12 rounded-xl">
                Redeem Another
              </Button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-md">
        <div className="text-center mb-8 animate-fade-in">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Gift className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Redeem Voucher</h1>
          <p className="text-muted-foreground">Enter your voucher code to add funds</p>
        </div>

        <div className="bg-card rounded-3xl p-6 shadow-soft mb-6 animate-scale-in">
          <form onSubmit={handleRedeem} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="code">Voucher Code</Label>
              <div className="relative">
                <Ticket className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="code"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="Enter code (e.g., WELCOME10)"
                  className="pl-10 h-14 rounded-xl text-lg uppercase tracking-wider"
                />
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full h-14 text-lg rounded-xl transition-smooth hover:scale-[1.02]"
              disabled={loading}
            >
              {loading ? "Redeeming..." : "Redeem Voucher"}
            </Button>
          </form>
        </div>

        {/* Demo Vouchers */}
        <div className="animate-fade-in" style={{ animationDelay: '150ms' }}>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-5 w-5 text-primary" />
            <h2 className="font-semibold">Available Demo Codes</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {availableVouchers.slice(0, 4).map((voucher) => (
              <button
                key={voucher.code}
                onClick={() => setCode(voucher.code)}
                className="bg-card rounded-xl p-4 text-left hover:shadow-soft transition-all hover:scale-[1.02] border-2 border-transparent hover:border-primary/20"
              >
                <p className="font-mono font-bold text-primary">{voucher.code}</p>
                <p className="text-sm text-muted-foreground">${voucher.amount} value</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default RedeemVoucher;
