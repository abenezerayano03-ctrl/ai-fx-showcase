import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Lock,
  Smartphone,
  CheckCircle2,
  X,
  Loader2,
  RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface OTPOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  onVerify: () => void;
  amount?: string;
  recipient?: string;
}

const OTPOverlay: React.FC<OTPOverlayProps> = ({ isOpen, onClose, onVerify, amount, recipient }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (isOpen && timer > 0) {
      const interval = setInterval(() => setTimer(prev => prev - 1), 1000);
      return () => clearInterval(interval);
    }
    if (timer === 0) setCanResend(true);
  }, [isOpen, timer]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  const handleVerify = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsVerified(true);
      setTimeout(() => {
        onVerify();
      }, 1500);
    }, 2000);
  };

  const handleResend = () => {
    setTimer(60);
    setCanResend(false);
    setOtp(['', '', '', '', '', '']);
  };

  const resetState = () => {
    setOtp(['', '', '', '', '', '']);
    setIsVerifying(false);
    setIsVerified(false);
    setTimer(60);
    setCanResend(false);
  };

  const handleClose = () => {
    resetState();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-primary/80 backdrop-blur-md"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="relative w-full max-w-md bg-background rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Header gradient */}
            <div className="h-2 bg-gradient-to-r from-primary via-secondary to-accent"></div>

            {/* Close button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={handleClose}
              className="absolute top-4 right-4 z-10"
            >
              <X className="h-5 w-5" />
            </Button>

            <div className="p-8 space-y-6">
              {!isVerified ? (
                <>
                  {/* Icon */}
                  <div className="text-center space-y-4">
                    <motion.div
                      animate={{ rotateY: [0, 360] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                      className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto"
                    >
                      <Lock className="h-10 w-10 text-primary" />
                    </motion.div>
                    <div>
                      <h3 className="text-2xl font-bold">Security Verification</h3>
                      <p className="text-sm text-muted-foreground mt-2">
                        Enter the 6-digit code sent to your phone
                      </p>
                    </div>
                  </div>

                  {/* Transaction Summary */}
                  {(amount || recipient) && (
                    <div className="p-4 bg-muted/50 rounded-xl border border-border/50">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Transaction Summary</p>
                      {amount && (
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">Amount</span>
                          <span className="font-bold">{amount}</span>
                        </div>
                      )}
                      {recipient && (
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-sm text-muted-foreground">Recipient</span>
                          <span className="font-bold">{recipient}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* OTP Inputs */}
                  <div className="flex justify-center gap-3">
                    {otp.map((digit, index) => (
                      <motion.input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        className={cn(
                          "w-12 h-14 text-center text-xl font-bold rounded-xl border-2 transition-all outline-none",
                          digit
                            ? "border-secondary bg-secondary/5 text-foreground"
                            : "border-border bg-muted/30 text-foreground focus:border-secondary"
                        )}
                        whileFocus={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      />
                    ))}
                  </div>

                  {/* Timer / Resend */}
                  <div className="text-center">
                    {canResend ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleResend}
                        className="gap-2 text-secondary"
                      >
                        <RefreshCw className="h-3 w-3" />
                        Resend Code
                      </Button>
                    ) : (
                      <p className="text-xs text-muted-foreground">
                        Resend code in <span className="font-bold text-foreground">{timer}s</span>
                      </p>
                    )}
                  </div>

                  {/* Verify Button */}
                  <Button
                    onClick={handleVerify}
                    disabled={otp.some(d => !d) || isVerifying}
                    className="w-full h-14 bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg font-bold shadow-lg shadow-secondary/20"
                  >
                    {isVerifying ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin mr-2" />
                        Verifying...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="h-5 w-5 mr-2" />
                        Verify & Confirm
                      </>
                    )}
                  </Button>

                  {/* Security badges */}
                  <div className="flex items-center justify-center gap-4 text-[10px] text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Smartphone className="h-3 w-3" /> SMS Verification
                    </span>
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3" /> 256-bit Encrypted
                    </span>
                  </div>
                </>
              ) : (
                /* Success State */
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-8 space-y-4"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                    className="w-24 h-24 bg-secondary/20 rounded-full flex items-center justify-center mx-auto"
                  >
                    <CheckCircle2 className="h-12 w-12 text-secondary" />
                  </motion.div>
                  <div>
                    <h3 className="text-2xl font-bold text-secondary">Verified!</h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      Transaction confirmed successfully
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OTPOverlay;
