import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Lightbulb } from 'lucide-react';

const tips = [
  { en: 'Try the 24-hour rule: Wait a day before making non-essential purchases.', te: 'అనవసరమైన కొనుగోళ్లు చేయడానికి ముందు ఒక రోజు ఆగండి.' },
  { en: 'Keep an emergency fund equal to 3 months of expenses.', te: '3 నెలల ఖర్చులకు సమానమైన అత్యవసర నిధిని ఉంచండి.' },
  { en: 'Track every expense, no matter how small. Small savings add up!', te: 'ప్రతి ఖర్చును ట్రాక్ చేయండి. చిన్న పొదుపులు కలిసి పెద్దవి అవుతాయి!' },
  { en: 'Set automatic transfers to your savings account on payday.', te: 'జీతం వచ్చిన రోజు పొదుపు ఖాతాకు ఆటోమేటిక్ బదిలీలు సెట్ చేయండి.' },
  { en: 'Review subscriptions monthly - cancel what you don\'t use.', te: 'నెలవారీ సబ్‌స్క్రిప్షన్‌లను సమీక్షించండి - ఉపయోగించనివి రద్దు చేయండి.' },
];

const DailyTip: React.FC = () => {
  const { language } = useLanguage();
  const [tipIndex, setTipIndex] = useState(0);

  useEffect(() => {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
    setTipIndex(dayOfYear % tips.length);
  }, []);

  const tip = tips[tipIndex];

  return (
    <Card className="border-0 bg-gradient-to-r from-primary/5 to-secondary/5 shadow-card">
      <CardContent className="p-4 flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
          <Lightbulb className="h-5 w-5 text-accent" />
        </div>
        <div>
          <p className="text-xs font-semibold text-accent mb-1">💡 Daily Tip</p>
          <p className="text-sm text-foreground">{language === 'en' ? tip.en : tip.te}</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default DailyTip;
