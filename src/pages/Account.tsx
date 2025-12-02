import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { useVouchers } from "@/lib/vouchers";
import { useNavigate, Link } from "react-router-dom";
import { useEffect } from "react";
import { 
  User, Wallet, Gift, History, LogOut, ChevronRight, 
  CreditCard, Settings, Heart, ShoppingBag 
} from "lucide-react";

const Account = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { transactions } = useVouchers();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: "/account" } });
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated || !user) return null;

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const menuItems = [
    { icon: Wallet, label: "My Wallet", path: "/wallet", description: `Balance: $${user.balance.toFixed(2)}` },
    { icon: Gift, label: "Redeem Voucher", path: "/redeem-voucher", description: "Enter voucher code" },
    { icon: CreditCard, label: "Send Voucher", path: "/send-voucher", description: "Gift to friends" },
    { icon: History, label: "Transaction History", path: "/transactions", description: `${transactions.length} transactions` },
    { icon: ShoppingBag, label: "My Orders", path: "/orders", description: "View order history" },
    { icon: Heart, label: "Wishlist", path: "/wishlist", description: "Saved items" },
    { icon: Settings, label: "Settings", path: "/settings", description: "Account settings" },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Profile Header */}
        <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-6 mb-6 animate-fade-in">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <User className="h-10 w-10 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <p className="text-muted-foreground">{user.email}</p>
              {user.phone && <p className="text-sm text-muted-foreground">{user.phone}</p>}
            </div>
          </div>
          
          {/* Balance Card */}
          <div className="mt-6 bg-card rounded-2xl p-4 shadow-soft">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Account Balance</p>
                <p className="text-3xl font-bold text-primary">${user.balance.toFixed(2)}</p>
              </div>
              <Link to="/redeem-voucher">
                <Button className="rounded-xl">
                  <Gift className="mr-2 h-4 w-4" />
                  Add Funds
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-3 animate-fade-in" style={{ animationDelay: '100ms' }}>
          {menuItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <Link key={item.path} to={item.path}>
                <div 
                  className="bg-card rounded-2xl p-4 flex items-center gap-4 hover:shadow-soft transition-all duration-300 hover:scale-[1.01]"
                  style={{ animationDelay: `${(i + 1) * 50}ms` }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </Link>
            );
          })}

          {/* Logout Button */}
          <Button
            variant="outline"
            className="w-full h-14 rounded-2xl text-destructive border-destructive/20 hover:bg-destructive/10 mt-6"
            onClick={handleLogout}
          >
            <LogOut className="mr-2 h-5 w-5" />
            Sign Out
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default Account;
