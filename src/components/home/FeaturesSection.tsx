import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card, CardContent } from '@/components/ui/card';
import { Wallet, TrendingUp, Target, Shield, PiggyBank, Users, Calculator, BookOpen } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: Wallet,
      title: t('features.expense'),
      description: t('features.expenseDesc'),
      color: 'text-sakthi-pink',
      bgColor: 'bg-sakthi-pink/10',
    },
    {
      icon: TrendingUp,
      title: t('features.income'),
      description: t('features.incomeDesc'),
      color: 'text-sakthi-green',
      bgColor: 'bg-sakthi-green/10',
    },
    {
      icon: Target,
      title: t('features.goals'),
      description: t('features.goalsDesc'),
      color: 'text-sakthi-gold',
      bgColor: 'bg-sakthi-gold/10',
    },
    {
      icon: Shield,
      title: t('features.security'),
      description: t('features.securityDesc'),
      color: 'text-sakthi-purple',
      bgColor: 'bg-sakthi-purple/10',
    },
    {
      icon: PiggyBank,
      title: 'Smart Budgeting',
      description: 'AI-powered budget recommendations: 50% Needs, 30% Wants, 20% Savings',
      color: 'text-sakthi-orange',
      bgColor: 'bg-sakthi-orange/10',
    },
    {
      icon: Users,
      title: 'Ummadi Support Fund',
      description: 'Group savings where women support each other financially',
      color: 'text-sakthi-pink',
      bgColor: 'bg-sakthi-pink/10',
    },
    {
      icon: Calculator,
      title: 'EMI Calculator',
      description: 'Calculate affordable loans and discover government schemes',
      color: 'text-sakthi-green',
      bgColor: 'bg-sakthi-green/10',
    },
    {
      icon: BookOpen,
      title: 'Financial Learning',
      description: 'Daily 1-minute lessons for easy financial literacy',
      color: 'text-sakthi-purple',
      bgColor: 'bg-sakthi-purple/10',
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            {t('features.title')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Complete financial management tools designed with women in mind
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="group border-0 shadow-card hover:shadow-glow transition-all duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className={`w-14 h-14 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`h-7 w-7 ${feature.color}`} />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
