import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Copy, Download, Repeat, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import Confetti from 'react-confetti';
import useWindowSize from 'react-use/lib/useWindowSize';

const TransferSuccess = () => {
    const navigate = useNavigate();
    const { width, height } = useWindowSize();

    return (
        <div className="max-w-2xl mx-auto text-center flex flex-col justify-center min-h-[80vh]">
            <Confetti width={width} height={height} recycle={false} numberOfPieces={300} />
            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
            >
                <div className="w-24 h-24 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="h-12 w-12 text-secondary" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight">Transfer Successful!</h1>
                <p className="text-muted-foreground mt-2">You have successfully sent money to Yared T. Selassie.</p>
            </motion.div>

            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
                <Card className="mt-8 text-left shadow-xl border-border/20 rounded-2xl">
                    <CardContent className="p-6 space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">You Sent</span>
                            <span className="font-bold text-xl">$1,000.00 USD</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-muted-foreground">Recipient Received</span>
                            <span className="font-bold text-xl text-secondary">54,850.00 ETB</span>
                        </div>
                        <div className="p-4 bg-muted/50 rounded-xl border border-border/50 text-sm space-y-2">
                             <div className="flex justify-between"><span>Final Exchange Rate:</span><span className="font-semibold">1 USD = 54.85 ETB</span></div>
                             <div className="flex justify-between"><span>Money Saved (AI):</span><span className="font-semibold text-emerald-500">$12.00</span></div>
                             <div className="flex justify-between"><span>Transaction ID:</span><span className="font-semibold font-mono flex items-center gap-2">T78X...9B2P <Copy className="h-3 w-3 cursor-pointer"/></span></div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            <motion.div 
              initial={{ y: 20, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }} 
              transition={{ delay: 0.8 }}
              className="mt-8 flex flex-col sm:flex-row justify-center gap-4"
            >
                <Button onClick={() => navigate('/')} className="h-12 text-lg">Done</Button>
                <Button variant="outline" className="h-12 text-lg gap-2"><Download className="h-4 w-4"/> Download Receipt</Button>
                <Button variant="secondary" className="h-12 text-lg gap-2"><Repeat className="h-4 w-4"/> Send Again</Button>
            </motion.div>
        </div>
    );
};

export default TransferSuccess;
