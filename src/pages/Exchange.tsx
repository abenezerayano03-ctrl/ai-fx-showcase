import React, { useState, useContext } from 'react';
import { OTPContext } from '@/App';
import { motion } from 'framer-motion';
import { 
  ArrowRightLeft, 
  Search, 
  Info, 
  CheckCircle2, 
  Building2, 
  Star,
  ShieldCheck,
  Zap,
  TrendingUp,
  ChevronRight
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const providers = [
  {
    id: 1,
    name: 'Dashen Bank',
    type: 'Bank',
    rate: 54.85,
    fee: 0,
    speed: 'Instant',
    trust: 4.9,
    features: ['Best Rate', 'Regulated'],
    recommended: true,
  },
  {
    id: 2,
    name: 'Awash Bank',
    type: 'Bank',
    rate: 54.72,
    fee: 1.5,
    speed: '< 2 hours',
    trust: 4.8,
    features: ['Low Fee'],
    recommended: false,
  },
  {
    id: 3,
    name: 'CBE (Commercial Bank of Ethiopia)',
    type: 'Bank',
    rate: 54.60,
    fee: 2.0,
    speed: 'Same Day',
    trust: 4.7,
    features: ['Trusted'],
    recommended: false,
  },
  {
    id: 4,
    name: 'Express Remit',
    type: 'Digital',
    rate: 54.45,
    fee: 5.0,
    speed: 'Instant',
    trust: 4.5,
    features: ['Mobile First'],
    recommended: false,
  },
];

const Exchange = () => {
  const [sendAmount, setSendAmount] = useState('1000');
  const [receiveAmount, setReceiveAmount] = useState('54850');
  const [selectedProvider, setSelectedProvider] = useState<number | null>(1);
  const { openOTP } = useContext(OTPContext);

  const handleExchange = () => {
    openOTP(`$${sendAmount} USD`, 'Dashen Bank');
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <Badge className="bg-secondary/10 text-secondary border-none mb-2">Live Rates</Badge>
          <h1 className="text-3xl font-bold tracking-tight">NuruX Exchange</h1>
          <p className="text-muted-foreground">Compare and swap currencies with the best providers in Africa.</p>
        </div>
        <Card className="bg-secondary/5 border-secondary/20 p-4 max-w-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-secondary/20 text-secondary rounded-lg">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-secondary-foreground">AI Intelligence</p>
              <p className="text-[10px] text-muted-foreground">Swap ETB to USD now. Rates are 0.5% higher than last week.</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Converter Section */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="border-border/50 shadow-xl overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-primary via-secondary to-accent"></div>
            <CardHeader>
              <CardTitle>Transfer Calculator</CardTitle>
              <CardDescription>Enter amount to see real-time estimates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">You Send</label>
                  <div className="flex items-center gap-2 p-1 bg-muted rounded-xl border border-border focus-within:ring-2 focus-within:ring-secondary transition-all">
                    <Input 
                      type="number" 
                      value={sendAmount} 
                      onChange={(e) => setSendAmount(e.target.value)}
                      className="border-none bg-transparent text-xl font-bold focus-visible:ring-0" 
                    />
                    <Select defaultValue="USD">
                      <SelectTrigger className="w-[100px] border-none bg-background rounded-lg font-bold">
                        <SelectValue placeholder="USD" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD</SelectItem>
                        <SelectItem value="EUR">EUR</SelectItem>
                        <SelectItem value="GBP">GBP</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex justify-center -my-3 relative z-10">
                  <Button size="icon" variant="secondary" className="rounded-full shadow-lg border-4 border-background h-12 w-12">
                    <ArrowRightLeft className="h-5 w-5 rotate-90" />
                  </Button>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Recipient Receives</label>
                  <div className="flex items-center gap-2 p-1 bg-muted rounded-xl border border-border focus-within:ring-2 focus-within:ring-secondary transition-all">
                    <Input 
                      type="number" 
                      value={receiveAmount} 
                      readOnly
                      className="border-none bg-transparent text-xl font-bold focus-visible:ring-0" 
                    />
                    <Select defaultValue="ETB">
                      <SelectTrigger className="w-[100px] border-none bg-background rounded-lg font-bold">
                        <SelectValue placeholder="ETB" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ETB">ETB</SelectItem>
                        <SelectItem value="KES">KES</SelectItem>
                        <SelectItem value="NGN">NGN</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="space-y-3 p-4 bg-muted/50 rounded-xl border border-border/50 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Exchange Rate</span>
                  <span className="font-semibold">1 USD = 54.85 ETB</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground flex items-center gap-1">Transfer Fee <Info className="h-3 w-3" /></span>
                  <span className="font-semibold text-emerald-500">Free</span>
                </div>
                <div className="pt-2 border-t border-border flex justify-between items-center">
                  <span className="font-bold">Total to Pay</span>
                  <span className="font-bold text-lg">${sendAmount} USD</span>
                </div>
              </div>

              <Button onClick={handleExchange} className="w-full h-14 bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg font-bold shadow-lg shadow-secondary/20">
                Continue to Payment
              </Button>

              <div className="flex items-center justify-center gap-4 text-[10px] text-muted-foreground">
                <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3 text-secondary" /> Secured by SSL</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="h-3 w-3 text-secondary" /> Guaranteed Rate</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Providers Section */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-xl">Top Rated Providers</h3>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="text-xs h-8">All</Button>
              <Button variant="ghost" size="sm" className="text-xs h-8 bg-muted">Banks</Button>
              <Button variant="ghost" size="sm" className="text-xs h-8">Digital</Button>
            </div>
          </div>

          <div className="space-y-4">
            {providers.map((provider, index) => (
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div 
                key={provider.id}
                onClick={() => setSelectedProvider(provider.id)}
                className={cn(
                  "p-5 rounded-2xl border transition-all cursor-pointer relative group",
                  selectedProvider === provider.id 
                    ? "border-secondary bg-secondary/5 shadow-md shadow-secondary/5" 
                    : "border-border hover:border-secondary/50 hover:bg-muted/50"
                )}
              >
                {provider.recommended && (
                  <div className="absolute -top-3 left-6">
                    <Badge className="bg-secondary text-secondary-foreground border-none text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                      Recommended
                    </Badge>
                  </div>
                )}
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center text-white",
                      provider.type === 'Bank' ? "bg-primary" : "bg-indigo-600"
                    )}>
                      {provider.type === 'Bank' ? <Building2 className="h-6 w-6" /> : <Zap className="h-6 w-6" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-lg flex items-center gap-2">
                        {provider.name}
                        <div className="flex items-center gap-1 px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-600 rounded-full text-[10px]">
                          <Star className="h-3 w-3 fill-current" />
                          {provider.trust}
                        </div>
                      </h4>
                      <p className="text-xs text-muted-foreground">{provider.type} • Delivery: {provider.speed}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-8 text-right">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Exchange Rate</p>
                      <p className="text-xl font-black text-primary">1 : {provider.rate}</p>
                    </div>
                    <div className="hidden sm:block">
                      <p className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Total Fee</p>
                      <p className={cn("text-xl font-black", provider.fee === 0 ? "text-emerald-500" : "text-primary")}>
                        {provider.fee === 0 ? 'Free' : `$${provider.fee}`}
                      </p>
                    </div>
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                      selectedProvider === provider.id ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground group-hover:bg-secondary/20 group-hover:text-secondary"
                    )}>
                      <ChevronRight className="h-6 w-6" />
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 overflow-x-auto no-scrollbar pt-2">
                  {provider.features.map((feature, idx) => (
                    <Badge key={idx} variant="outline" className="text-[10px] font-medium border-border/50 bg-background/50 text-muted-foreground px-2">
                      {feature}
                    </Badge>
                  ))}
                  <div className="ml-auto text-[10px] text-emerald-500 font-bold flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    Active Now
                  </div>
                </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Exchange;
