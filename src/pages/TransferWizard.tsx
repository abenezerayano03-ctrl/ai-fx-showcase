import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, ArrowLeft, Send, User, Landmark, ShieldCheck, CheckCircle2, Copy, Zap, Clock, Banknote, UserPlus, 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';

const steps = [
  { id: 1, title: 'Amount', icon: Banknote },
  { id: 2, title: 'Recipient', icon: UserPlus },
  { id: 3, title: 'Provider', icon: Landmark },
  { id: 4, title: 'Review', icon: ShieldCheck },
];

const providers = [
  { name: 'Dashen Bank', rate: '54.85 ETB', fee: 'Free', time: 'Instant', trust: 4.9, recommended: true },
  { name: 'Awash Bank', rate: '54.72 ETB', fee: '$1.50', time: '< 2 hours', trust: 4.8 },
  { name: 'CBE', rate: '54.60 ETB', fee: '$2.00', time: 'Same Day', trust: 4.7 },
];

const TransferWizard = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const navigate = useNavigate();

  const handleNext = () => currentStep < 4 && setCurrentStep(s => s + 1);
  const handleBack = () => currentStep > 1 && setCurrentStep(s => s - 1);
  
  const handleConfirm = () => {
    navigate('/transfer-success');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
       <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight">Premium Money Transfer</h1>
        <p className="text-muted-foreground">Send money smarter with transparent fees and live rates.</p>
      </div>
      
      {/* Progress Steps */}
      <div className="flex items-center justify-between px-4">
        {steps.map((step, idx) => (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center gap-2">
              <motion.div
                animate={{
                  scale: currentStep === step.id ? 1.1 : 1,
                  backgroundColor: currentStep >= step.id ? 'var(--color-secondary)' : 'var(--color-muted)',
                }}
                className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center transition-colors",
                  currentStep >= step.id ? "text-white" : "text-muted-foreground"
                )}
              >
                {currentStep > step.id ? (
                  <CheckCircle2 className="h-6 w-6" />
                ) : (
                  <step.icon className="h-5 w-5" />
                )}
              </motion.div>
              <p className={cn("text-xs font-bold", currentStep >= step.id ? "text-foreground" : "text-muted-foreground")}>
                {step.title}
              </p>
            </div>
            {idx < steps.length - 1 && (
              <div className="flex-1 h-0.5 mx-2 rounded-full overflow-hidden bg-muted">
                <motion.div
                  className="h-full bg-secondary"
                  initial={{ width: '0%' }}
                  animate={{ width: currentStep > step.id ? '100%' : '0%' }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <Card className="shadow-xl border-border/20 rounded-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
          >
            {currentStep === 1 && <StepAmount />}
            {currentStep === 2 && <StepRecipient />}
            {currentStep === 3 && <StepProvider />}
            {currentStep === 4 && <StepReview />}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="p-6 flex items-center justify-between border-t border-border mt-4">
          <Button variant="ghost" onClick={handleBack} disabled={currentStep === 1} className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
          {currentStep < 4 ? (
            <Button onClick={handleNext} className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
              Continue <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleConfirm} className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
              Confirm & Send <Send className="h-4 w-4" />
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};

const StepAmount = () => (
  <div className="p-8">
    <h3 className="text-xl font-bold mb-2">How much would you like to transfer?</h3>
    <p className="text-muted-foreground mb-6">Enter the amount you wish to send or receive.</p>
    <div className="space-y-4">
      <div>
        <Label className="font-bold">You send</Label>
        <Input type="number" defaultValue="1000" className="h-16 text-3xl font-bold mt-1" />
        <p className="text-sm text-muted-foreground mt-1">USD</p>
      </div>
      <div className="text-center my-4 text-muted-foreground">=</div>
      <div>
        <Label className="font-bold">Recipient receives</Label>
        <Input type="number" defaultValue="54850" readOnly className="h-16 text-3xl font-bold mt-1 bg-muted/50" />
        <p className="text-sm text-muted-foreground mt-1">ETB</p>
      </div>
    </div>
    <Card className="mt-6 bg-muted/50 border-border/50">
      <CardContent className="p-4 space-y-2 text-sm">
        <div className="flex justify-between"><span>Exchange Rate:</span><span className="font-bold">1 USD = 54.85 ETB</span></div>
        <div className="flex justify-between"><span>Fee:</span><span className="font-bold text-emerald-500">Free</span></div>
        <div className="flex justify-between"><span>Delivery Time:</span><span className="font-bold">Instant</span></div>
        <Separator className="my-2" />
        <div className="flex justify-between font-bold"><span>Total to pay:</span><span>$1,000.00 USD</span></div>
      </CardContent>
    </Card>
  </div>
);

const StepRecipient = () => (
  <div className="p-8">
    <h3 className="text-xl font-bold mb-2">Who are you sending money to?</h3>
    <p className="text-muted-foreground mb-6">Select a recipient or add a new one.</p>
    <div className="space-y-4">
      <Button variant="outline" className="w-full h-20 flex justify-start items-center gap-4 card-hover">
        <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center"><UserPlus /></div>
        <div>
          <p className="font-bold">Add New Recipient</p>
          <p className="text-sm text-muted-foreground">Bank account, mobile money, etc.</p>
        </div>
      </Button>
      <div className="text-center text-xs text-muted-foreground uppercase py-2">Or select from existing</div>
      <div className="space-y-2">
        <Button variant="outline" className="w-full h-20 flex justify-start items-center gap-4 card-hover border-secondary bg-secondary/5">
          <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center"><User /></div>
          <div>
            <p className="font-bold">Yared T. Selassie</p>
            <p className="text-sm text-muted-foreground">Dashen Bank - **** 4321</p>
          </div>
          <CheckCircle2 className="ml-auto text-secondary" />
        </Button>
        <Button variant="outline" className="w-full h-20 flex justify-start items-center gap-4 card-hover">
          <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center"><User /></div>
          <div>
            <p className="font-bold">Frehiwot Lemma</p>
            <p className="text-sm text-muted-foreground">CBE Birr - 091 *** **23</p>
          </div>
        </Button>
      </div>
    </div>
  </div>
);

const StepProvider = () => (
   <div className="p-8">
    <h3 className="text-xl font-bold mb-2">Choose Your Provider</h3>
    <p className="text-muted-foreground mb-6">Compare rates, fees, and delivery times from trusted partners.</p>
     <div className="space-y-4">
       {providers.map((p, i) => (
         <motion.div
           key={i}
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.3, delay: i * 0.1 }}
         >
         <Card className={cn("card-hover cursor-pointer transition-all", p.recommended && "border-secondary bg-secondary/5")}>
           {p.recommended && <Badge className="absolute -top-2 left-4 bg-secondary text-secondary-foreground">AI Recommended</Badge>}
           <CardContent className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center"><Landmark className="text-muted-foreground" /></div>
              <p className="font-bold">{p.name}</p>
            </div>
             <div className="text-right">
              <p className="font-bold text-primary">{p.rate}</p>
               <p className="text-xs text-muted-foreground">{p.fee} &bull; {p.time}</p>
             </div>
             {p.recommended && <CheckCircle2 className="text-secondary" />}
           </CardContent>
         </Card>
         </motion.div>
       ))}
     </div>
   </div>
);


const StepReview = () => (
  <div className="p-8">
    <h3 className="text-xl font-bold mb-2">Review Your Transfer</h3>
    <p className="text-muted-foreground mb-6">Please check the details below before confirming.</p>
    <Card className="bg-muted/50 border-border/50">
      <CardContent className="p-6 space-y-4">
        <div className="flex justify-between items-center"><span className="text-muted-foreground">You Send</span><span className="font-bold text-2xl">$1,000.00 USD</span></div>
        <Separator/>
        <div className="flex justify-between items-center"><span className="text-muted-foreground">Recipient Gets</span><span className="font-bold text-2xl text-secondary">54,850.00 ETB</span></div>
         <Separator/>
        <div className="space-y-3 pt-2">
           <div className="flex justify-between text-sm"><span className="text-muted-foreground">Recipient</span><span className="font-semibold">Yared T. Selassie</span></div>
           <div className="flex justify-between text-sm"><span className="text-muted-foreground">Bank</span><span className="font-semibold">Dashen Bank - **** 4321</span></div>
           <div className="flex justify-between text-sm"><span className="text-muted-foreground">Provider</span><span className="font-semibold">Dashen Bank</span></div>
           <div className="flex justify-between text-sm"><span className="text-muted-foreground">Delivery</span><span className="font-semibold">Instant</span></div>
        </div>
      </CardContent>
    </Card>
    <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-start gap-3">
        <Zap className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
        <p className="text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
            <span className="font-bold">AI Insight:</span> You're sending when the USD/ETB rate is 1.2% above the 30-day average. You've saved an estimated <strong>$12.00</strong> compared to last week.
        </p>
    </div>
  </div>
);


export default TransferWizard;
