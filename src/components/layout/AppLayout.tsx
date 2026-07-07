import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  RefreshCw, 
  Send, 
  Wallet, 
  Store, 
  Briefcase, 
  BrainCircuit, 
  Landmark, 
  ShieldCheck, 
  Settings,
  Bell,
  Search,
  User,
  Menu,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface SidebarProps {
  className?: string;
  onClose?: () => void;
}

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: RefreshCw, label: 'Exchange', path: '/exchange' },
  { icon: Send, label: 'New Transfer', path: '/transfer-wizard' },
  { icon: Wallet, label: 'Wallet', path: '/wallet' },
  { icon: Store, label: 'Marketplace', path: '/marketplace' },
  { icon: BrainCircuit, label: 'AI Insights', path: '/ai-insights' },
];

export const Sidebar = ({ className, onClose }: SidebarProps) => {
  const location = useLocation();

  return (
    <div className={cn("pb-12 h-full bg-primary text-primary-foreground border-r border-border/10 relative", className)}>
      {onClose && (
        <Button variant="ghost" size="icon" onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white hover:bg-white/10">
          <X className="h-5 w-5" />
        </Button>
      )}
      <div className="space-y-4 py-4">
        <div className="px-6 py-4 mb-4 flex items-center gap-2">
          <div className="w-10 h-10 flex items-center justify-center">
            <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/152abc2a-0805-4952-82d1-e916a387a5fa/nurux-logo-dff510a9-1783452085427.webp" alt="NuruX Logo" className="w-full h-full" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white">NuruX</h2>
            <p className="text-[10px] text-accent font-medium uppercase tracking-wider">Intelligent Finance</p>
          </div>
        </div>
        <div className="px-3 py-2">
          <motion.div className="space-y-1">
            {navItems.map((item, index) => (
              <motion.div
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.2 + index * 0.05 }}
              >
                <Link to={item.path} onClick={onClose}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start gap-4 hover:bg-white/10 hover:text-white transition-all duration-200 py-6",
                      location.pathname === item.path 
                        ? "bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-lg shadow-secondary/20" 
                        : "text-primary-foreground/70"
                    )}
                  >
                    <item.icon className="h-5 w-5" />
                    <span className="font-medium">{item.label}</span>
                  </Button>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      <div className="absolute bottom-8 left-0 right-0 px-6">
        <div className="p-4 bg-white/5 rounded-xl border border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-secondary/20 rounded-full text-secondary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <span className="text-sm font-semibold">Tier 1 Verified</span>
          </div>
          <p className="text-xs text-primary-foreground/50 mb-4">Complete your KYC to unlock higher limits.</p>
          <Link to="/kyc" onClick={onClose}>
            <Button variant="outline" className="w-full text-xs h-8 bg-transparent border-white/20 hover:bg-white/10 text-white">
              Upgrade Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-4 md:px-6 h-16 flex items-center justify-between">
        <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(true)}>
          <Menu className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-4 flex-1">
          <div className="relative w-full max-w-md hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search transactions, providers..." 
              className="pl-10 bg-muted/50 border-none focus-visible:ring-1 focus-visible:ring-primary"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-primary">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-secondary rounded-full border-2 border-background"></span>
          </Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
            <Settings className="h-5 w-5" />
          </Button>
          <div className="h-8 w-[1px] bg-border mx-2"></div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-3 cursor-pointer group">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-semibold group-hover:text-primary transition-colors">Abebe Kebede</p>
                    <p className="text-[10px] text-muted-foreground">Personal Account</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white border-2 border-background shadow-sm overflow-hidden">
                    <User className="h-6 w-6" />
                  </div>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem onClick={() => navigate('/')}> <User className="mr-2 h-4 w-4"/> Personal</DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('/business-dashboard')}> <Briefcase className="mr-2 h-4 w-4"/> Business</DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('/provider-portal')}> <Landmark className="mr-2 h-4 w-4"/> Provider</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </header>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 left-0 z-[70] w-72 lg:hidden"
            >
              <Sidebar onClose={() => setMobileOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export const AppLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar className="hidden lg:block w-72 shrink-0 fixed inset-y-0" />
      <div className="flex-1 lg:pl-72">
        <Navbar />
        <main className="p-4 md:p-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
};
