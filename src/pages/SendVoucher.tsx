import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/lib/auth";
import { useVouchers } from "@/lib/vouchers";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Send, Mail, DollarSign, CheckCircle, Copy, Gift } from "lucide-react";

const SendVoucher = () => {
  const { user, isAuthenticated, updateBalance } = useAuth();
  const { sendVoucher } = useVouchers();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState<{ code: string; email: string; amount: number } | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: "/send-voucher" } });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated || !user) return null;

  const presetAmounts = [10, 25, 50, 100];

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const amountNum = parseFloat(amount);
    
    if (!email.trim()) {
      toast.error("Please enter recipient email");
      return;
    }

    if (!amountNum || amountNum <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    if (amountNum > user.balance) {
      toast.error("Insufficient balance");
      return;
    }

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const result = sendVoucher(amountNum, email.trim());
    
    if (result.success && result.code) {
      updateBalance(user.balance - amountNum);
      setSent({ code: result.code, email: email.trim(), amount: amountNum });
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
    
    setLoading(false);
  };

  const copyCode = () => {
    if (sent?.code) {
      navigator.clipboard.writeText(sent.code);
      toast.success("Code copied to clipboard!");
    }
  };

  if (sent) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 max-w-md text-center">
          <div className="animate-scale-in">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold mb-4">Voucher Sent!</h1>
            <p className="text-muted-foreground mb-6">
              A ${sent.amount} voucher has been created for {sent.email}
            </p>
            
            <div className="bg-card rounded-2xl p-6 mb-6">
              <p className="text-sm text-muted-foreground mb-2">Voucher Code</p>
              <div className="flex items-center justify-center gap-3">
                <p className="text-2xl font-mono font-bold text-primary">{sent.code}</p>
                <Button variant="ghost" size="icon" onClick={copyCode}>
                  <Copy className="h-5 w-5" />
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Share this code with {sent.email}
              </p>
            </div>
            
            <div className="space-y-3">
              <Button onClick={() => navigate("/wallet")} className="w-full h-12 rounded-xl">
                Back to Wallet
              </Button>
              <Button variant="outline" onClick={() => { setSent(null); setEmail(""); setAmount(""); }} className="w-full h-12 rounded-xl">
                Send Another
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
          <h1 className="text-3xl font-bold mb-2">Send Voucher</h1>
          <p className="text-muted-foreground">Gift your balance to friends</p>
        </div>

        {/* Balance Info */}
        <div className="bg-muted/50 rounded-2xl p-4 mb-6 text-center animate-fade-in">
          <p className="text-sm text-muted-foreground">Your Balance</p>
          <p className="text-2xl font-bold text-primary">${user.balance.toFixed(2)}</p>
        </div>

        <div className="bg-card rounded-3xl p-6 shadow-soft animate-scale-in">
          <form onSubmit={handleSend} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Recipient Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="friend@email.com"
                  className="pl-10 h-12 rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="amount"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  min="1"
                  max={user.balance}
                  className="pl-10 h-12 rounded-xl text-lg"
                />
              </div>
              
              {/* Preset Amounts */}
              <div className="flex gap-2 mt-3">
                {presetAmounts.map((preset) => (
                  <Button
                    key={preset}
                    type="button"
                    variant={amount === String(preset) ? "default" : "outline"}
                    size="sm"
                    onClick={() => setAmount(String(preset))}
                    disabled={preset > user.balance}
                    className="flex-1 rounded-lg"
                  >
                    ${preset}
                  </Button>
                ))}
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full h-14 text-lg rounded-xl transition-smooth hover:scale-[1.02]"
              disabled={loading || !amount || parseFloat(amount) > user.balance}
            >
              <Send className="mr-2 h-5 w-5" />
              {loading ? "Sending..." : `Send $${amount || '0'} Voucher`}
            </Button>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default SendVoucher;
