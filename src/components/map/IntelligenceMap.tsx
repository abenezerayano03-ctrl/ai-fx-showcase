import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, Zap, TrendingUp, Search } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

// Mock data
const countries = [
  { name: 'Ethiopia', pos: { x: 300, y: 150 }, code: 'ET' },
  { name: 'Kenya', pos: { x: 280, y: 220 }, code: 'KE' },
  { name: 'Nigeria', pos: { x: 100, y: 140 }, code: 'NG' },
  { name: 'South Africa', pos: { x: 220, y: 350 }, code: 'ZA' },
  { name: 'Egypt', pos: { x: 240, y: 50 }, code: 'EG' },
  { name: 'USA', pos: { x: -150, y: 80}, code: 'US'},
  { name: 'UK', pos: { x: 50, y: 30}, code: 'GB'}
];

const corridors = [
  { from: 'US', to: 'ET', volume: 8, label: 'USA -> ETB' },
  { from: 'GB', to: 'NG', volume: 6, label: 'UK -> NGN' },
  { from: 'ZA', to: 'KE', volume: 4, label: 'ZAR -> KES' },
  { from: 'ET', to: 'KE', volume: 5, label: 'ETB -> KES' },
];


const IntelligenceMap = () => {
    const [selected, setSelected] = useState('ET');

  return (
    <Card className="shadow-xl border-border/20 rounded-2xl overflow-hidden relative min-h-[600px]">
        <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/152abc2a-0805-4952-82d1-e916a387a5fa/global-money-map-521604dd-1783438146888.webp" className="absolute inset-0 w-full h-full object-cover opacity-10" alt="map bg"/>
         <div className="absolute inset-0 bg-primary/80 backdrop-blur-sm"></div>
      <CardContent className="p-6 relative z-10">
        <div className="flex justify-between items-start text-white">
            <div>
                <h3 className="text-2xl font-bold flex items-center gap-2"><Map/> Africa Money Intelligence Map</h3>
                <p className="text-white/60">Real-time visualization of financial corridors.</p>
            </div>
            <Badge className="bg-secondary text-secondary-foreground font-bold">LIVE</Badge>
        </div>

        <div className="relative w-full h-[500px]">
            <svg viewBox="-200 0 600 400" className="w-full h-full">
                {/* Corridors */}
                {corridors.map(c => {
                    const fromCountry = countries.find(cy => cy.code === c.from);
                    const toCountry = countries.find(cy => cy.code === c.to);
                    if(!fromCountry || !toCountry) return null;
                    return (
                        <g key={c.label}>
                        <motion.path
                            d={`M ${fromCountry.pos.x} ${fromCountry.pos.y} Q ${(fromCountry.pos.x + toCountry.pos.x)/2} ${(fromCountry.pos.y + toCountry.pos.y)/2 - 50} ${toCountry.pos.x} ${toCountry.pos.y}`}
                            fill="none"
                            stroke="rgba(251, 191, 36, 0.4)"
                            strokeWidth={c.volume}
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 1.5, delay: 0.5 }}
                         />
                         </g>
                    )
                })}
                {/* Countries */}
                {countries.map(c => (
                    <g key={c.name} transform={`translate(${c.pos.x}, ${c.pos.y})`} onClick={() => setSelected(c.code)} className="cursor-pointer">
                        <motion.circle 
                            r={selected === c.code ? 15 : 10}
                            fill={selected === c.code ? 'var(--color-secondary)' : 'rgba(255,255,255,0.2)'}
                            stroke="rgba(255,255,255,0.8)"
                            strokeWidth={2}
                            animate={{ scale: [1, 1.1, 1]}}
                            transition={{ duration: 2, repeat: Infinity}}
                        />
                        <text y={28} textAnchor="middle" fill="white" fontSize="10px" fontWeight="bold">{c.name}</text>
                    </g>
                ))}
            </svg>
        </div>

        <AnimatePresence>
        {selected && (
            <motion.div 
              initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} exit={{opacity:0, y:20}}
              className="absolute bottom-6 left-6 right-6"
            >
                <Card className="bg-background/80 backdrop-blur-lg border-border/30 shadow-2xl">
                    <CardContent className="p-4 flex items-center justify-between">
                       <div className="flex items-center gap-4">
                           <div className="text-4xl">🇪🇹</div>
                           <div>
                               <h4 className="font-bold">Ethiopia (ETB)</h4>
                               <p className="text-xs text-muted-foreground">1 USD = 54.85 ETB</p>
                           </div>
                       </div>
                       <div className="flex items-center gap-4">
                         <div className="text-right">
                           <p className="text-xs text-muted-foreground">Sentiment</p>
                           <p className="font-bold text-emerald-500 flex items-center gap-1 justify-end"><TrendingUp className="h-4 w-4"/> Bullish</p>
                         </div>
                         <Button size="sm" className="gap-2"><Search className="h-4 w-4"/> Explore</Button>
                       </div>
                    </CardContent>
                </Card>
            </motion.div>
        )}
        </AnimatePresence>

      </CardContent>
    </Card>
  );
};

export default IntelligenceMap;
