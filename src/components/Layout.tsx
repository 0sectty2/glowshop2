import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Search, Menu, Heart, Home, Package, User, Wallet, Gift, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  const { getTotalItems } = useCart();
  const { isAuthenticated, user } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { path: "/", label: "Home", icon: Home },
    { path: "/products", label: "Products", icon: Package },
    { path: "/wishlist", label: "Wishlist", icon: Heart },
  ];

  const accountLinks = [
    { path: "/account", label: "My Account", icon: User },
    { path: "/wallet", label: "Wallet", icon: Wallet },
    { path: "/redeem-voucher", label: "Redeem Voucher", icon: Gift },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-white font-bold text-lg">G</span>
              </div>
              <span className="text-xl font-bold hidden sm:block">Glow Beauty</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path}>
                  <Button
                    variant={location.pathname === link.path ? "default" : "ghost"}
                    className="transition-smooth"
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              {/* Search */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSearchOpen(!searchOpen)}
                className="transition-smooth"
              >
                <Search className="h-5 w-5" />
              </Button>

              {/* Account - Desktop */}
              <Link to={isAuthenticated ? "/account" : "/login"} className="hidden md:block">
                <Button variant="ghost" size="icon" className="transition-smooth">
                  <User className="h-5 w-5" />
                </Button>
              </Link>

              {/* Cart */}
              <Link to="/cart">
                <Button variant="ghost" size="icon" className="relative transition-smooth">
                  <ShoppingCart className="h-5 w-5" />
                  {getTotalItems() > 0 && (
                    <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center animate-scale-in">
                      {getTotalItems()}
                    </span>
                  )}
                </Button>
              </Link>

              {/* Mobile Menu */}
              <Sheet>
                <SheetTrigger asChild className="md:hidden">
                  <Button variant="ghost" size="icon">
                    <Menu className="h-5 w-5" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-72 p-0 bg-background">
                  <div className="flex flex-col h-full">
                    {/* Mobile Menu Header */}
                    <div className="p-4 border-b border-border bg-gradient-to-br from-primary/5 to-accent/5">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                            <span className="text-white font-bold">G</span>
                          </div>
                          <span className="font-bold text-lg">Glow Beauty</span>
                        </div>
                        <SheetClose asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <X className="h-5 w-5" />
                          </Button>
                        </SheetClose>
                      </div>
                      
                      {isAuthenticated && user ? (
                        <div className="bg-card rounded-xl p-3">
                          <p className="font-semibold">{user.name}</p>
                          <p className="text-sm text-muted-foreground">${user.balance.toFixed(2)} balance</p>
                        </div>
                      ) : (
                        <Link to="/login">
                          <SheetClose asChild>
                            <Button className="w-full rounded-xl">Sign In</Button>
                          </SheetClose>
                        </Link>
                      )}
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex-1 p-4 space-y-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 px-3">Menu</p>
                      {navLinks.map((link) => {
                        const Icon = link.icon;
                        const isActive = location.pathname === link.path;
                        return (
                          <Link key={link.path} to={link.path}>
                            <SheetClose asChild>
                              <button
                                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                                  isActive 
                                    ? 'bg-primary text-primary-foreground' 
                                    : 'hover:bg-muted'
                                }`}
                              >
                                <Icon className="h-5 w-5" />
                                <span className="font-medium">{link.label}</span>
                              </button>
                            </SheetClose>
                          </Link>
                        );
                      })}

                      {isAuthenticated && (
                        <>
                          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2 px-3 pt-4">Account</p>
                          {accountLinks.map((link) => {
                            const Icon = link.icon;
                            const isActive = location.pathname === link.path;
                            return (
                              <Link key={link.path} to={link.path}>
                                <SheetClose asChild>
                                  <button
                                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                                      isActive 
                                        ? 'bg-primary text-primary-foreground' 
                                        : 'hover:bg-muted'
                                    }`}
                                  >
                                    <Icon className="h-5 w-5" />
                                    <span className="font-medium">{link.label}</span>
                                  </button>
                                </SheetClose>
                              </Link>
                            );
                          })}
                        </>
                      )}
                    </nav>

                    {/* Mobile Menu Footer */}
                    <div className="p-4 border-t border-border">
                      <div className="bg-muted/50 rounded-xl p-3 text-sm text-muted-foreground space-y-1">
                        <p>✓ Free Delivery</p>
                        <p>✓ Cash on Delivery</p>
                      </div>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>

          {/* Search Bar */}
          {searchOpen && (
            <div className="pb-4 animate-slide-up">
              <Input
                type="search"
                placeholder="Search for products..."
                className="max-w-md"
              />
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Glow Beauty</h3>
              <p className="text-sm text-muted-foreground">
                Your destination for premium makeup and skincare products.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Shop</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/products?category=Face" className="hover:text-foreground transition-smooth">Face</Link></li>
                <li><Link to="/products?category=Eyes" className="hover:text-foreground transition-smooth">Eyes</Link></li>
                <li><Link to="/products?category=Lips" className="hover:text-foreground transition-smooth">Lips</Link></li>
                <li><Link to="/products?category=Skin Care" className="hover:text-foreground transition-smooth">Skin Care</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><span className="hover:text-foreground transition-smooth cursor-pointer">Contact Us</span></li>
                <li><span className="hover:text-foreground transition-smooth cursor-pointer">Shipping Info</span></li>
                <li><span className="hover:text-foreground transition-smooth cursor-pointer">Returns</span></li>
                <li><span className="hover:text-foreground transition-smooth cursor-pointer">FAQ</span></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Delivery</h4>
              <p className="text-sm text-muted-foreground mb-2">
                ✓ Free Delivery on all orders
              </p>
              <p className="text-sm text-muted-foreground">
                ✓ Cash on Delivery available
              </p>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2024 Glow Beauty. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
