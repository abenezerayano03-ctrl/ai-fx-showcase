import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
    Users, Briefcase, Plus, Upload, BarChart, ShieldAlert, ArrowRight 
} from 'lucide-react';

const BusinessDashboard = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3"><Briefcase/> Business Dashboard</h1>
          <p className="text-muted-foreground">Manage your organization's international finances.</p>
        </div>
        <Button className="gap-2"><Plus/> New Payment</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Total Volume (Month)</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">$1,250,400.00</div>
                  <p className="text-xs text-muted-foreground">+15.2% from last month</p>
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Team Members</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">12</div>
                  <p className="text-xs text-muted-foreground">2 Admins, 10 Members</p>
              </CardContent>
          </Card>
           <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
                  <ShieldAlert className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-2xl font-bold">4</div>
                  <p className="text-xs text-muted-foreground">2 payments, 2 members</p>
              </CardContent>
          </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="shadow-lg">
              <CardHeader><CardTitle>Quick Actions</CardTitle></CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                  <Button variant="outline" className="h-24 flex-col gap-2 card-hover"><Upload/> Bulk Payments</Button>
                  <Button variant="outline" className="h-24 flex-col gap-2 card-hover"><Users/> Manage Team</Button>
                  <Button variant="outline" className="h-24 flex-col gap-2 card-hover"><BarChart/> View Reports</Button>
                  <Button variant="outline" className="h-24 flex-col gap-2 card-hover"><ShieldAlert/> Risk Center</Button>
              </CardContent>
          </Card>
          <Card className="bg-primary text-primary-foreground shadow-lg border-none">
              <CardHeader><CardTitle>Automate your Payroll</CardTitle></CardHeader>
              <CardContent>
                  <p className="text-primary-foreground/80 mb-4">
                      Pay your international team in their local currencies with one click.
                      Save time and reduce fees with our automated bulk payment system.
                  </p>
                  <Button variant="secondary" className="gap-2">
                      Explore Automation <ArrowRight className="h-4 w-4"/>
                  </Button>
              </CardContent>
          </Card>
      </div>
    </div>
  );
};

export default BusinessDashboard;
