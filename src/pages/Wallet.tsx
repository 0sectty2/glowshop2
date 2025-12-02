import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { useVouchers } from "@/lib/vouchers";
import { useNavigate, Link } from "react-router-dom";
import { useEffect } from "react";
import { Wallet as WalletIcon, Gift, Send, ArrowUpRight, ArrowDownLeft, Clock } from "lucide-react";

const Wallet = () => {
  const { user, isAuthenticated } = useAuth();
  const { transactions } = useVouchers();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: "/wallet" } });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated || !user) return null;

  const recentTransactions = transactions.slice(0, 5);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <h1 className="text-3xl font-bold mb-6 animate-fade-in">My Wallet</h1>

        {/* Balance Card */}
        <div className="bg-gradient-to-br from-primary to-accent rounded-3xl p-6 text-white mb-6 animate-scale-in">
          <div className="flex items-center gap-3 mb-4">
            <WalletIcon className="h-8 w-8" />
            <span className="text-lg opacity-90">Available Balance</span>
          </div>
          <p className="text-5xl font-bold mb-6">${user.balance.toFixed(2)}</p>
          
          <div className="flex gap-3">
            <Link to="/redeem-voucher" className="flex-1">
              <Button variant="secondary" className="w-full rounded-xl h-12">
                <Gift className="mr-2 h-5 w-5" />
                Add Funds
              </Button>
            </Link>
            <Link to="/send-voucher" className="flex-1">
              <Button variant="secondary" className="w-full rounded-xl h-12">
                <Send className="mr-2 h-5 w-5" />
                Send
              </Button>
            </Link>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4 mb-8 animate-fade-in" style={{ animationDelay: '100ms' }}>
          <Link to="/redeem-voucher">
            <div className="bg-card rounded-2xl p-4 text-center hover:shadow-soft transition-all hover:scale-[1.02]">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-green-100 flex items-center justify-center">
                <ArrowDownLeft className="h-6 w-6 text-green-600" />
              </div>
              <p className="font-semibold">Redeem</p>
              <p className="text-sm text-muted-foreground">Enter code</p>
            </div>
          </Link>
          <Link to="/send-voucher">
            <div className="bg-card rounded-2xl p-4 text-center hover:shadow-soft transition-all hover:scale-[1.02]">
              <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-blue-100 flex items-center justify-center">
                <ArrowUpRight className="h-6 w-6 text-blue-600" />
              </div>
              <p className="font-semibold">Send</p>
              <p className="text-sm text-muted-foreground">Gift voucher</p>
            </div>
          </Link>
        </div>

        {/* Recent Transactions */}
        <div className="animate-fade-in" style={{ animationDelay: '150ms' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Recent Activity</h2>
            <Link to="/transactions">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          </div>

          {recentTransactions.length > 0 ? (
            <div className="space-y-3">
              {recentTransactions.map((tx) => (
                <div key={tx.id} className="bg-card rounded-xl p-4 flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    tx.amount > 0 ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {tx.amount > 0 ? (
                      <ArrowDownLeft className="h-5 w-5 text-green-600" />
                    ) : (
                      <ArrowUpRight className="h-5 w-5 text-red-600" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{tx.description}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(tx.date).toLocaleDateString()}
                    </p>
                  </div>
                  <p className={`font-bold ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-card rounded-2xl p-8 text-center">
              <Clock className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">No transactions yet</p>
              <Link to="/redeem-voucher">
                <Button className="mt-4">Redeem Your First Voucher</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Wallet;
