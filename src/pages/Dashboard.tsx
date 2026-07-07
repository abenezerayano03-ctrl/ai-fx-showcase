import React from 'react';
import { motion } from 'framer-motion';
import { AppLayout } from '@/components/layout/AppLayout';
import {
  TrendingUp,
  Lightbulb,
  ArrowUpRight,
  ArrowDownLeft,
  History,
  Zap,
  RefreshCw,
  MessageSquare,
  Globe,
  Plus,
  Send
} from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import IntelligenceMap from '@/components/map/IntelligenceMap';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const chartData = [
  { name: 'Mon', rate: 112 },
  { name: 'Tue', rate: 115 },
  { name: 'Wed', rate: 113 },
  { name: 'Thu', rate: 118 },
  { name: 'Fri', rate: 122 },
  { name: 'Sat', rate: 121 },
  { name: 'Sun', rate: 125 },
];

const transactions = [
  { id: 1, type: 'send', recipient: 'Yared Selassie', amount: '-$450.00', status: 'Completed', date: '2 hours ago', icon: ArrowUpRight, color: 'text-red-500' },
  { id: 2, type: 'receive', recipient: 'From Fiverr Inc.', amount: '+€1,200.00', status: 'Completed', date: '5 hours ago', icon: ArrowDownLeft, color: 'text-emerald-500' },
  { id: 3, type: 'exchange', recipient: 'USD to ETB', amount: '$100.00', status: 'Completed', date: 'Yesterday', icon: RefreshCw, color: 'text-blue-500' },
];

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Financial Overview</h1>
          <p className="text-muted-foreground">Welcome back, Abebe. Here's what's happening with your money.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <History className="h-4 w-4" />
            Statements
          </Button>
          <Button className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
            <Plus className="h-4 w-4" />
            Add Funds
          </Button>
        </div>
      </div>

      {/* Wallet Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-primary text-primary-foreground border-none shadow-xl overflow-hidden relative h-full">
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <CardHeader className="pb-2">
            <CardDescription className="text-primary-foreground/70 flex items-center gap-2 uppercase text-[10px] font-bold tracking-widest">
              Main Wallet <Badge className="bg-accent/20 text-accent border-none text-[8px] h-4">Default</Badge>
            </CardDescription>
            <CardTitle className="text-3xl font-bold">ETB 142,500.00</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-xs text-primary-foreground/60">
              <span className="flex items-center text-secondary font-medium"><TrendingUp className="h-3 w-3 mr-1" /> +12.5%</span>
              <span>vs last month</span>
            </div>
          </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >

        <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow h-full">
          <CardHeader className="pb-2 space-y-0">
            <div className="flex items-center justify-between">
              <CardDescription className="uppercase text-[10px] font-bold tracking-widest">US Dollar</CardDescription>
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-lg">
                <Globe className="h-4 w-4" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold">$4,250.80</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">≈ ETB 233,794.00</p>
          </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
        <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow h-full">
          <CardHeader className="pb-2 space-y-0">
            <div className="flex items-center justify-between">
              <CardDescription className="uppercase text-[10px] font-bold tracking-widest">Euro</CardDescription>
              <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 rounded-lg">
                <Globe className="h-4 w-4" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold">€840.00</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">≈ ETB 52,080.00</p>
          </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
        <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow bg-secondary/5 border-secondary/20 h-full">
          <CardHeader className="pb-2 space-y-0">
            <div className="flex items-center justify-between">
              <CardDescription className="uppercase text-[10px] font-bold tracking-widest text-secondary font-bold">AI Recommended</CardDescription>
              <div className="p-2 bg-secondary/20 text-secondary rounded-lg animate-pulse">
                <Zap className="h-4 w-4" />
              </div>
            </div>
            <CardTitle className="text-xl font-bold text-secondary-foreground">Best Time to Buy ETB</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-[10px] text-muted-foreground leading-relaxed">Rates are predicted to drop by 2.4% in the next 48 hours.</p>
          </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Trend Chart */}
        <motion.div
          className="lg:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Card className="border-border/50 shadow-sm h-full">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>USD/ETB Rate Trend</CardTitle>
                <CardDescription>Live market data for the last 7 days</CardDescription>
              </div>
              <Badge variant="outline" className="text-secondary border-secondary/30 bg-secondary/5 font-mono">
                1 USD = 54.85 ETB
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="h-[300px] w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--color-secondary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--color-secondary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" opacity={0.5} />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: 'var(--color-muted-foreground)', fontSize: 12 }}
                />
                <YAxis
                  hide
                  domain={['dataMin - 5', 'dataMax + 5']}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'var(--color-card)',
                    borderColor: 'var(--color-border)',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="rate"
                  stroke="var(--color-secondary)"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRate)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
            </Card>
        </motion.div>

        {/* Recent Transactions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >

        <Card className="border-border/50 shadow-sm h-full">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest transactions</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-secondary hover:text-secondary/80 text-xs font-bold">
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {transactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={cn("p-2 rounded-xl bg-muted group-hover:bg-primary/5 transition-colors", tx.color)}>
                      <tx.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{tx.recipient}</p>
                      <p className="text-[10px] text-muted-foreground">{tx.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">{tx.amount}</p>
                    <Badge className={cn(
                      "text-[9px] h-5 border-none font-semibold",
                      tx.status === 'Completed' ? "bg-emerald-500/10 text-emerald-600" : "bg-amber-500/10 text-amber-600"
                    )}>
                      {tx.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">

        <motion.div
          className="xl:col-span-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <IntelligenceMap />
        </motion.div>


        <div className="xl:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <Card className="bg-gradient-to-br from-secondary/10 to-accent/10 border-none p-6 text-left shadow-lg h-full">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-secondary/20 rounded-full text-secondary">
                <Lightbulb className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-lg">NuruX AI Coach</h4>
            </div>
            <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
              The ETB has strengthened by 0.8% against the USD this week. Consider exchanging your dollars now to maximize value.
            </p>
            <Button size="sm" variant="secondary" className="w-full font-bold">Explore Opportunity</Button>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
          <Card className="border-border/50 p-6 h-full">
            <h4 className="font-bold mb-3">Quick Actions</h4>
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="h-20 flex-col gap-2 card-hover"><Send/> Send Money</Button>
              <Button variant="outline" className="h-20 flex-col gap-2 card-hover"><RefreshCw/> Exchange</Button>
              <Button variant="outline" className="h-20 flex-col gap-2 card-hover"><Plus/> Add Funds</Button>
              <Button variant="outline" className="h-20 flex-col gap-2 card-hover"><MessageSquare/> Get Help</Button>
            </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
