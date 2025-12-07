import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';

const MotivationSection: React.FC = () => {
  const { t } = useLanguage();

  const quotes = [
    { text: t('motivation.quote1'), emoji: '💰' },
    { text: t('motivation.quote2'), emoji: '👨‍👩‍👧‍👦' },
    { text: t('motivation.quote3'), emoji: '🌟' },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gradient">Shakti Advice</span>
          </h2>
          <p className="text-muted-foreground">Daily motivation to fuel your financial journey</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {quotes.map((quote, index) => (
            <Card 
              key={index} 
              className="relative overflow-hidden border-0 gradient-primary text-primary-foreground shadow-glow"
            >
              <CardContent className="p-8 text-center">
                <div className="absolute top-4 left-4 opacity-20">
                  <Quote className="h-12 w-12" />
                </div>
                <div className="text-4xl mb-4">{quote.emoji}</div>
                <p className="text-lg font-medium leading-relaxed relative z-10">
                  "{quote.text}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MotivationSection;
