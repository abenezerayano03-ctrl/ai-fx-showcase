import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Upload,
  Camera,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  FileText,
  Fingerprint,
  User,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

const steps = [
  { id: 1, title: 'Personal Info', icon: User, description: 'Basic details' },
  { id: 2, title: 'ID Document', icon: FileText, description: 'Upload ID' },
  { id: 3, title: 'Face Verify', icon: Camera, description: 'Selfie check' },
  { id: 4, title: 'Complete', icon: ShieldCheck, description: 'All done' },
];

const KYCVerification = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isVerifying, setIsVerifying] = useState(false);
  const [idUploaded, setIdUploaded] = useState(false);
  const [selfieTaken, setSelfieTaken] = useState(false);

  const handleNext = () => {
    if (currentStep === 2 && !idUploaded) {
      setIdUploaded(true);
    }
    if (currentStep === 3 && !selfieTaken) {
      setSelfieTaken(true);
    }
    if (currentStep < 4) {
      if (currentStep === 3) {
        setIsVerifying(true);
        setTimeout(() => {
          setIsVerifying(false);
          setCurrentStep(4);
        }, 2000);
      } else {
        setCurrentStep(prev => prev + 1);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(prev => prev - 1);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <Badge className="bg-secondary/10 text-secondary border-none mb-2">SECURITY</Badge>
        <h1 className="text-3xl font-bold tracking-tight">Identity Verification</h1>
        <p className="text-muted-foreground">Complete KYC to unlock higher transfer limits and premium features.</p>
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
              <div className="text-center hidden sm:block">
                <p className={cn("text-xs font-bold", currentStep >= step.id ? "text-foreground" : "text-muted-foreground")}>
                  {step.title}
                </p>
              </div>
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

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="border-border/50 shadow-xl overflow-hidden">
            <div className="h-1.5 bg-gradient-to-r from-primary via-secondary to-accent"></div>
            
            {currentStep === 1 && (
              <>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      <User className="h-5 w-5" />
                    </div>
                    Personal Information
                  </CardTitle>
                  <CardDescription>Enter your legal name as it appears on your government ID.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider">First Name</Label>
                      <Input placeholder="Abebe" defaultValue="Abebe" className="h-12" />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-wider">Last Name</Label>
                      <Input placeholder="Kebede" defaultValue="Kebede" className="h-12" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider">Date of Birth</Label>
                    <Input type="date" defaultValue="1990-05-15" className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-wider">National ID Number</Label>
                    <Input placeholder="ETH-XXXX-XXXX-XXXX" className="h-12 font-mono" />
                  </div>
                  <div className="p-4 bg-muted/50 rounded-xl border border-border/50 flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Your information is encrypted and stored securely. We comply with Ethiopian National Bank regulations and international AML/KYC standards.
                    </p>
                  </div>
                </CardContent>
              </>
            )}

            {currentStep === 2 && (
              <>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      <FileText className="h-5 w-5" />
                    </div>
                    Upload ID Document
                  </CardTitle>
                  <CardDescription>Upload a clear photo of your government-issued ID (Passport, National ID, or Driver's License).</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div
                    onClick={() => setIdUploaded(true)}
                    className={cn(
                      "border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all",
                      idUploaded
                        ? "border-secondary bg-secondary/5"
                        : "border-border hover:border-secondary/50 hover:bg-muted/30"
                    )}
                  >
                    {idUploaded ? (
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="space-y-3"
                      >
                        <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto">
                          <CheckCircle2 className="h-8 w-8 text-secondary" />
                        </div>
                        <p className="font-bold text-secondary">Document Uploaded Successfully</p>
                        <p className="text-xs text-muted-foreground">national_id_front.jpg • 2.4 MB</p>
                      </motion.div>
                    ) : (
                      <div className="space-y-4">
                        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                          <Upload className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="font-bold">Click to upload or drag and drop</p>
                          <p className="text-xs text-muted-foreground mt-1">PNG, JPG or PDF (max 10MB)</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {['Front', 'Back', 'Selfie with ID'].map((label, idx) => (
                      <div key={label} className="aspect-square rounded-xl bg-muted/50 border border-border/50 flex flex-col items-center justify-center gap-2 p-3">
                        <Camera className="h-5 w-5 text-muted-foreground" />
                        <span className="text-[10px] font-medium text-muted-foreground text-center">{label}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </>
            )}

            {currentStep === 3 && (
              <>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      <Camera className="h-5 w-5" />
                    </div>
                    Face Verification
                  </CardTitle>
                  <CardDescription>Take a selfie to verify your identity matches your ID document.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="relative aspect-square max-w-sm mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-primary/5 to-secondary/5 border-2 border-border">
                    <div className="absolute inset-0 flex items-center justify-center">
                      {!selfieTaken ? (
                        <div className="text-center space-y-4">
                          <motion.div
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="w-32 h-32 rounded-full border-4 border-dashed border-secondary/50 flex items-center justify-center mx-auto"
                          >
                            <Camera className="h-12 w-12 text-secondary/50" />
                          </motion.div>
                          <p className="text-sm text-muted-foreground">Position your face within the circle</p>
                        </div>
                      ) : (
                        <motion.div
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="text-center space-y-3"
                        >
                          <div className="w-32 h-32 rounded-full bg-secondary/20 flex items-center justify-center mx-auto">
                            <CheckCircle2 className="h-16 w-16 text-secondary" />
                          </div>
                          <p className="font-bold text-secondary">Face Captured</p>
                        </motion.div>
                      )}
                    </div>
                    {isVerifying && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 bg-primary/80 backdrop-blur-sm flex items-center justify-center"
                      >
                        <div className="text-center text-white space-y-3">
                          <Loader2 className="h-12 w-12 animate-spin mx-auto" />
                          <p className="font-bold">Verifying Identity...</p>
                          <p className="text-xs text-white/60">AI matching in progress</p>
                        </div>
                      </motion.div>
                    )}
                  </div>
                  <div className="flex justify-center">
                    <Button
                      onClick={() => setSelfieTaken(true)}
                      disabled={selfieTaken}
                      className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90"
                    >
                      <Camera className="h-4 w-4" />
                      {selfieTaken ? 'Selfie Captured' : 'Take Selfie'}
                    </Button>
                  </div>
                  <div className="flex items-center justify-center gap-6 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Fingerprint className="h-3 w-3" /> Biometric Match</span>
                    <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3" /> Liveness Detection</span>
                  </div>
                </CardContent>
              </>
            )}

            {currentStep === 4 && (
              <CardContent className="py-16 text-center space-y-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                >
                  <div className="w-24 h-24 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShieldCheck className="h-12 w-12 text-secondary" />
                  </div>
                </motion.div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">Verification Complete!</h3>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    Your identity has been verified. You now have access to Tier 2 limits and premium features.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg mx-auto pt-4">
                  <div className="p-4 bg-muted/50 rounded-xl text-center">
                    <p className="text-2xl font-black text-secondary">$50K</p>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase">Daily Limit</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-xl text-center">
                    <p className="text-2xl font-black text-secondary">0%</p>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase">Fee on First Transfer</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-xl text-center">
                    <p className="text-2xl font-black text-accent">Tier 2</p>
                    <p className="text-[10px] text-muted-foreground font-bold uppercase">Account Level</p>
                  </div>
                </div>
              </CardContent>
            )}

            {/* Navigation */}
            {currentStep < 4 && (
              <div className="px-6 pb-6 flex items-center justify-between">
                <Button
                  variant="ghost"
                  onClick={handleBack}
                  disabled={currentStep === 1}
                  className="gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={isVerifying}
                  className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90"
                >
                  {isVerifying ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : currentStep === 3 ? (
                    <>
                      Submit for Verification
                      <ShieldCheck className="h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Continue
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            )}
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default KYCVerification;
