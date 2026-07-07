import React from 'react';
import { 
  BrainCircuit, 
  TrendingUp, 
  TrendingDown, 
  Lightbulb, 
  AlertCircle,
  Clock,
  ArrowUpRight,
  Target,
  BarChart3,
  Calendar
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const predictionData = [
  { day: 'Today', rate: 54.85 },
  { day: 'Tomorrow', rate: 55.12 },
  { day: 'Wed', rate: 54.90 },
  { day: 'Thu', rate: 54.45 },
  { day: 'Fri', rate: 54.20 },
  { day: 'Sat', rate: 53.95 },
  { day: 'Sun', rate: 53.80 },
];

const insights = [
  {
    title: 'Optimal Exchange Window',
    description: 'Our AI predicts a 2.4% drop in ETB rates by Friday. We recommend waiting 48 hours to exchange USD for ETB to maximize value.',
    type: 'success',
    icon: Clock,
  },
  {
    title: 'Market Volatility Alert',
    description: 'Higher than usual volatility detected in the KES/ETB corridor due to recent trade agreements. Monitor rates closely.',
    type: 'warning',
    icon: AlertCircle,
  },
  {
    title: 'Strategic Portfolio Insight',
    description: 'You currently hold 80% of your assets in ETB. Diversifying 15% into USD could reduce your currency risk profile.',
    type: 'info',
    icon: Lightbulb,
  },
];

const AIInsights = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-secondary/20 text-secondary rounded-2xl shadow-inner">
            <BrainCircuit className="h-10 w-10" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">AI Money Navigator</h1>
            <p className="text-muted-foreground">Advanced predictive analytics for smarter international finance.</p>
          </div>
        </div>
        <div className="flex items-center gap-2 p-1 bg-muted rounded-full">
          <Button variant="ghost" size="sm" className="rounded-full text-xs">Market View</Button>
          <Button size="sm" className="rounded-full text-xs bg-secondary text-secondary-foreground shadow-sm">My Insights</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Predictive Chart */}
        <Card className="lg:col-span-2 border-none shadow-2xl bg-primary text-primary-foreground overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <BrainCircuit className="h-64 w-64" />
          </div>
          <CardHeader>
            <div className="flex items-center justify-between relative z-10">
              <div>
                <CardTitle className="text-2xl">Future Rate Simulation (7-Day)</CardTitle>
                <CardDescription className="text-primary-foreground/60">AI-powered trend prediction for USD/ETB</CardDescription>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-accent uppercase tracking-widest mb-1">Confidence Score</p>
                <Badge className="bg-emerald-500/20 text-emerald-400 border-none font-bold">94.2% ACCURATE</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="h-[350px] w-full pt-4 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={predictionData}>
                <defs>
                  <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#fbbf24" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="day" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} 
                />
                <YAxis 
                  hide 
                  domain={['dataMin - 1', 'dataMax + 1']} 
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(15, 23, 42, 0.9)', 
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="rate" 
                  stroke="#fbbf24" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorPred)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
            <div className="mt-4 flex items-center justify-between text-xs text-primary-foreground/40 font-mono italic">
              <span>* Prediction based on historical data & current market news</span>
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> Updated 4 mins ago</span>
            </div>
          </CardContent>
        </Card>

        {/* AI Recommendations */}
        <div className="space-y-6">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-secondary" />
            Smart Advice
          </h3>
          <div className="space-y-4">
            {insights.map((insight, idx) => (
              <Card key={idx} className="border-border/50 hover:border-secondary/50 transition-all cursor-default group overflow-hidden">
                <CardContent className="p-5">
                  <div className="flex gap-4">
                    <div className={cn(
                      "p-3 rounded-xl h-fit",
                      insight.type === 'success' ? "bg-emerald-500/10 text-emerald-500" : 
                      insight.type === 'warning' ? "bg-amber-500/10 text-amber-500" : 
                      "bg-blue-500/10 text-blue-500"
                    )}>
                      <insight.icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-bold text-sm group-hover:text-primary transition-colors">{insight.title}</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">{insight.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="bg-gradient-to-br from-secondary/10 to-accent/10 border-none p-6 text-center">
            <Target className="h-10 w-10 text-secondary mx-auto mb-3" />
            <h4 className="font-bold mb-1">Set Price Alerts</h4>
            <p className="text-xs text-muted-foreground mb-4">Never miss a rate move. Set your target price and let our AI notify you.</p>
            <Button size="sm" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 w-full font-bold">Create Alert</Button>
          </Card>
        </div>
      </div>

      {/* Market Intelligence Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Global Sentiment', value: 'Bullish', icon: BarChart3, color: 'text-emerald-500' },
          { label: 'Trade Volume', value: '+42%', icon: TrendingUp, color: 'text-emerald-500' },
          { label: 'Market Interest', value: 'High', icon: Target, color: 'text-secondary' },
          { label: 'Next Major Event', value: '2 Days', icon: Calendar, color: 'text-primary' },
        ].map((item, idx) => (
          <Card key={idx} className="border-border/50 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-muted rounded-lg text-muted-foreground">
                <item.icon className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{item.label}</p>
                <p className={cn("text-lg font-black", item.color)}>{item.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Africa Intelligence Map Preview */}
      <Card className="border-none shadow-xl overflow-hidden min-h-[400px] flex items-center relative group">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/152abc2a-0805-4952-82d1-e916a387a5fa/fintech-dashboard-hero-457dd984-1783438147597.webp" 
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
          alt="Intelligence Map"
        />
        <div className="absolute inset-0 bg-primary/60 backdrop-blur-[2px]"></div>
        <div className="relative z-10 p-12 max-w-2xl text-white">
          <Badge className="bg-secondary text-secondary-foreground border-none mb-4 font-bold">REAL-TIME DATA</Badge>
          <h2 className="text-4xl font-black mb-4">Africa Money Intelligence Map</h2>
          <p className="text-lg text-white/80 mb-8 leading-relaxed">
            Visualize financial corridors across the continent. Track cross-border capital flow, identify emerging markets, and understand regional economic shifts as they happen.
          </p>
          <div className="flex items-center gap-4">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-bold px-8 rounded-full">Explore Full Map</Button>
            <div className="flex items-center gap-2 text-sm font-semibold text-accent animate-pulse">
              <span className="w-2 h-2 bg-accent rounded-full"></span>
              Live: 1,420 Active Corridors
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AIInsights;
