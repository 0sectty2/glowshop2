import { Layout } from "@/components/Layout";
import { useAuth } from "@/lib/auth";
import { useVouchers } from "@/lib/vouchers";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { ArrowUpRight, ArrowDownLeft, History, ShoppingBag, Gift, Send } from "lucide-react";

const Transactions = () => {
  const { isAuthenticated } = useAuth();
  const { transactions } = useVouchers();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: "/transactions" } });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case 'voucher_redeem':
        return <Gift className="h-5 w-5 text-green-600" />;
      case 'voucher_sent':
        return <Send className="h-5 w-5 text-red-600" />;
      case 'voucher_received':
        return <ArrowDownLeft className="h-5 w-5 text-green-600" />;
      case 'purchase':
        return <ShoppingBag className="h-5 w-5 text-red-600" />;
      default:
        return <History className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'voucher_redeem':
        return 'Voucher Redeemed';
      case 'voucher_sent':
        return 'Voucher Sent';
      case 'voucher_received':
        return 'Voucher Received';
      case 'purchase':
        return 'Purchase';
      default:
        return 'Transaction';
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <h1 className="text-3xl font-bold mb-6 animate-fade-in">Transaction History</h1>

        {transactions.length > 0 ? (
          <div className="space-y-3 animate-fade-in">
            {transactions.map((tx, i) => (
              <div 
                key={tx.id} 
                className="bg-card rounded-2xl p-4 flex items-center gap-4"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  tx.amount > 0 ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  {getIcon(tx.type)}
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{getTypeLabel(tx.type)}</p>
                  <p className="text-sm text-muted-foreground">{tx.description}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {new Date(tx.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-bold ${tx.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {tx.amount > 0 ? '+' : ''}${Math.abs(tx.amount).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-card rounded-3xl p-12 text-center animate-fade-in">
            <History className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <h2 className="text-xl font-semibold mb-2">No transactions yet</h2>
            <p className="text-muted-foreground">
              Your transaction history will appear here once you start using your wallet.
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Transactions;
