import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Briefcase, User, TrendingUp, Landmark, Globe, CheckCircle, Search, Star, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';

const steps = [
  { id: 1, title: 'Welcome' },
  { id: 2, title: 'Account Type' },
  { id: 3, title: 'Financial Goals' },
  { id: 4, title: 'Preferred Currencies' },
  { id: 5, title: 'Personalizing Your Experience' },
];

const TypingIndicator = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex items-center gap-1.5"
  >
    <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 0.8, repeat: Infinity }} className="w-2 h-2 bg-accent rounded-full" />
    <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 0.8, repeat: Infinity, delay: 0.1 }} className="w-2 h-2 bg-accent rounded-full" />
    <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }} className="w-2 h-2 bg-accent rounded-full" />
  </motion.div>
);

const AIMessage = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="flex items-start gap-3"
  >
    <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-accent-foreground flex-shrink-0 mt-1">
      <Zap className="w-5 h-5" />
    </div>
    <div className="p-4 bg-muted rounded-2xl rounded-tl-none text-muted-foreground font-medium">
      {children}
    </div>
  </motion.div>
);

const UserResponse = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex justify-end"
  >
    <div className="p-3 bg-secondary text-secondary-foreground rounded-2xl rounded-br-none font-medium">
      {children}
    </div>
  </motion.div>
);

const Onboarding = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [accountType, setAccountType] = useState<string | null>(null);
  const [goals, setGoals] = useState<string[]>([]);
  const [currencies, setCurrencies] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsTyping(false), 1000 + (currentStep * 200));
    return () => clearTimeout(timer);
  }, [currentStep]);
  
  const handleNext = () => {
    setIsTyping(true);
    setCurrentStep(prev => prev + 1);
  };
  
  const handleAccountSelect = (type: string) => {
    setAccountType(type);
    setTimeout(handleNext, 500);
  };

  const handleGoalToggle = (goal: string) => {
    setGoals(prev => prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]);
  };
  
  const handleCurrencyToggle = (currency: string) => {
    setCurrencies(prev => prev.includes(currency) ? prev.filter(c => c !== currency) : [...prev, currency]);
  };

  useEffect(() => {
    if (currentStep === 5) {
      setTimeout(() => {
        // Persist to localStorage
        localStorage.setItem('onboardingComplete', 'true');
        localStorage.setItem('userPreferences', JSON.stringify({ accountType, goals, currencies }));
        navigate('/');
      }, 3000);
    }
  }, [currentStep, accountType, goals, currencies, navigate]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl mx-auto"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 flex items-center justify-center">
             <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/152abc2a-0805-4952-82d1-e916a387a5fa/nurux-logo-dff510a9-1783452085427.webp" alt="NuruX Logo" className="w-full h-full" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Welcome to NuruX</h1>
            <p className="text-muted-foreground">A world-class financial platform proudly built for Africa.</p>
          </div>
        </div>

        <Card className="shadow-2xl border-border/20 rounded-3xl overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-primary via-secondary to-accent"></div>
          <CardContent className="p-6 md:p-8 min-h-[500px] flex flex-col">
            <div className="flex-grow space-y-6">
              <AnimatePresence>
                {currentStep === 1 && (
                  <>
                    <AIMessage delay={0.5}>
                      Hello! I'm your AI Money Navigator. I'm here to help you set up your account for a personalized experience.
                    </AIMessage>
                    <AIMessage delay={1.5}>
                      First, let's get to know you.
                    </AIMessage>
                  </>
                )}

                {currentStep === 2 && (
                  <>
                    <UserResponse>I'm ready!</UserResponse>
                    <AIMessage delay={1.2}>
                      Great! Are you using NuruX for personal or business use?
                    </AIMessage>
                    {!isTyping && (
                      <motion.div initial={{opacity: 0}} animate={{opacity: 1}} className="flex gap-4 pt-4 justify-end">
                        <Button onClick={() => handleAccountSelect('Personal')} variant="outline" className="gap-2 h-12 card-hover"><User/> Personal</Button>
                        <Button onClick={() => handleAccountSelect('Business')} variant="outline" className="gap-2 h-12 card-hover"><Briefcase/> Business</Button>
                      </motion.div>
                    )}
                  </>
                )}
                
                {currentStep === 3 && (
                   <>
                    <UserResponse>{accountType}</UserResponse>
                    <AIMessage delay={1.2}>
                      Got it. What are your main financial goals? You can select multiple.
                    </AIMessage>
                    {!isTyping && (
                      <motion.div initial={{opacity: 0}} animate={{opacity: 1}} className="space-y-3 pt-2">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                           <GoalButton icon={TrendingUp} label="Grow my savings" selected={goals.includes('Savings')} onClick={() => handleGoalToggle('Savings')} />
                           <GoalButton icon={Globe} label="Send/Receive money" selected={goals.includes('Transfers')} onClick={() => handleGoalToggle('Transfers')} />
                           <GoalButton icon={Landmark} label="Invest in assets" selected={goals.includes('Invest')} onClick={() => handleGoalToggle('Invest')} />
                           <GoalButton icon={Search} label="Monitor markets" selected={goals.includes('Monitor')} onClick={() => handleGoalToggle('Monitor')} />
                        </div>
                      </motion.div>
                    )}
                  </>
                )}
                
                {currentStep === 4 && (
                   <>
                    <UserResponse>Sounds good.</UserResponse>
                    <AIMessage delay={1.2}>
                      Which currencies are you most interested in?
                    </AIMessage>
                    {!isTyping && (
                       <motion.div initial={{opacity: 0}} animate={{opacity: 1}} className="space-y-3 pt-2">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          <CurrencyButton label="ETB" flag="🇪🇹" selected={currencies.includes('ETB')} onClick={() => handleCurrencyToggle('ETB')}/>
                          <CurrencyButton label="USD" flag="🇺🇸" selected={currencies.includes('USD')} onClick={() => handleCurrencyToggle('USD')}/>
                          <CurrencyButton label="EUR" flag="🇪🇺" selected={currencies.includes('EUR')} onClick={() => handleCurrencyToggle('EUR')}/>
                          <CurrencyButton label="KES" flag="🇰🇪" selected={currencies.includes('KES')} onClick={() => handleCurrencyToggle('KES')}/>
                          <CurrencyButton label="NGN" flag="🇳🇬" selected={currencies.includes('NGN')} onClick={() => handleCurrencyToggle('NGN')}/>
                          <CurrencyButton label="GBP" flag="🇬🇧" selected={currencies.includes('GBP')} onClick={() => handleCurrencyToggle('GBP')}/>
                           <CurrencyButton label="ZAR" flag="🇿🇦" selected={currencies.includes('ZAR')} onClick={() => handleCurrencyToggle('ZAR')}/>
                          <CurrencyButton label="AED" flag="🇦🇪" selected={currencies.includes('AED')} onClick={() => handleCurrencyToggle('AED')}/>
                        </div>
                       </motion.div>
                    )}
                  </>
                )}

                {currentStep === 5 && (
                  <motion.div 
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    transition={{delay: 0.5}}
                    className="flex flex-col items-center justify-center text-center h-full space-y-4"
                  >
                     <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.5 }}
                      className="w-24 h-24 bg-secondary/20 rounded-full flex items-center justify-center mx-auto"
                    >
                      <CheckCircle className="h-12 w-12 text-secondary" />
                    </motion.div>
                    <h3 className="text-2xl font-bold">All Set!</h3>
                    <p className="text-muted-foreground">
                      Personalizing your dashboard with AI insights...
                    </p>
                     <div className="w-full bg-muted rounded-full h-1.5 overflow-hidden">
                       <motion.div 
                         className="bg-secondary h-1.5"
                         initial={{width: '0%'}}
                         animate={{width: '100%'}}
                         transition={{duration: 2, ease: 'easeInOut'}}
                       />
                     </div>
                  </motion.div>
                )}

                {isTyping && currentStep < 5 && <AIMessage><TypingIndicator/></AIMessage>}
              </AnimatePresence>
            </div>
            
            <div className="pt-6 mt-auto">
              <AnimatePresence>
                {currentStep > 1 && currentStep < 5 && !isTyping && (
                  <motion.div 
                    initial={{opacity: 0}}
                    animate={{opacity: 1}}
                    className="flex justify-end"
                  >
                    <Button onClick={handleNext} className="gap-2 h-12 px-6 card-hover bg-secondary text-secondary-foreground hover:bg-secondary/90">
                      Continue <ArrowRight className="h-4 w-4" />
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

const GoalButton = ({ icon: Icon, label, selected, onClick }: any) => (
  <Button
    variant="outline"
    onClick={onClick}
    className={cn(
      "h-20 flex-col gap-2 justify-center text-center card-hover transition-all duration-200",
      selected && "bg-secondary/10 border-secondary text-secondary"
    )}
  >
    <Icon className="h-6 w-6" />
    <span className="text-xs font-semibold">{label}</span>
  </Button>
);

const CurrencyButton = ({ label, flag, selected, onClick }: any) => (
   <Button
    variant="outline"
    onClick={onClick}
    className={cn(
      "h-20 flex-col gap-2 justify-center text-center card-hover transition-all duration-200",
      selected && "bg-secondary/10 border-secondary text-secondary"
    )}
  >
    <span className="text-3xl">{flag}</span>
    <span className="text-xs font-bold">{label}</span>
  </Button>
);

export default Onboarding;
