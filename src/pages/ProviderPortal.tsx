import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
    Landmark, SlidersHorizontal, BarChart, Users, MessageSquare, ArrowRight 
} from 'lucide-react';

const ProviderPortal = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3"><Landmark/> Provider Portal</h1>
          <p className="text-muted-foreground">Manage your services on the NuruX marketplace.</p>
        </div>
        <Button className="gap-2"><SlidersHorizontal/> Update Rates</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Total Volume (24h)</CardTitle>
                  <BarChart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">$89,230.50</div>
                  <p className="text-xs text-muted-foreground">+5.1% vs yesterday</p>
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">1,402</div>
                  <p className="text-xs text-muted-foreground">Transactions in last hour: 88</p>
              </CardContent>
          </Card>
           <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Customer Reviews</CardTitle>
                  <MessageSquare className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">4.9 / 5.0</div>
                  <p className="text-xs text-muted-foreground">From 2,312 ratings</p>
              </CardContent>
          </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="shadow-lg">
              <CardHeader><CardTitle>Core Actions</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-24 flex-col gap-2 card-hover"><SlidersHorizontal/> Rate Management</Button>
                  <Button variant="outline" className="h-24 flex-col gap-2 card-hover"><Users/> Customer Insights</Button>
                  <Button variant="outline" className="h-24 flex-col gap-2 card-hover"><BarChart/> Performance Analytics</Button>
                  <Button variant="outline" className="h-24 flex-col gap-2 card-hover">API & Docs</Button>
              </CardContent>
          </Card>
          <Card className="bg-secondary text-secondary-foreground shadow-lg border-none">
              <CardHeader><CardTitle>Become a Premium Partner</CardTitle></CardHeader>
              <CardContent>
                  <p className="mb-4">
                      Get featured placement, lower commission, and dedicated support.
                      Increase your visibility and volume on Africa's fastest-growing fintech platform.
                  </p>
                  <Button variant="outline" className="gap-2 bg-white text-secondary hover:bg-white/90">
                      Learn More <ArrowRight className="h-4 w-4"/>
                  </Button>
              </CardContent>
          </Card>
      </div>
    </div>
  );
};

export default ProviderPortal;
