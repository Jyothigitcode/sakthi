import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFinance } from '@/contexts/FinanceContext';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from 'lucide-react';

const FinanceOverview: React.FC = () => {
  const { t } = useLanguage();
  const { getTotalIncome, getTotalExpenses, getBalance, getTotalSavings } = useFinance();

  const stats = [
    {
      label: t('dashboard.balance'),
      value: getBalance(),
      icon: Wallet,
      color: 'text-sakthi-purple',
      bgColor: 'bg-sakthi-purple/10',
      trend: 'up',
    },
    {
      label: t('dashboard.income'),
      value: getTotalIncome(),
      icon: TrendingUp,
      color: 'text-sakthi-green',
      bgColor: 'bg-sakthi-green/10',
      trend: 'up',
    },
    {
      label: t('dashboard.expense'),
      value: getTotalExpenses(),
      icon: TrendingDown,
      color: 'text-sakthi-pink',
      bgColor: 'bg-sakthi-pink/10',
      trend: 'down',
    },
    {
      label: t('dashboard.savings'),
      value: getTotalSavings(),
      icon: PiggyBank,
      color: 'text-sakthi-gold',
      bgColor: 'bg-sakthi-gold/10',
      trend: 'up',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <Card 
          key={index} 
          className="border-0 shadow-card hover:shadow-glow transition-all duration-300"
        >
          <CardContent className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className={`text-xs font-medium px-2 py-1 rounded-full ${
                stat.trend === 'up' ? 'bg-success/10 text-success' : 'bg-destructive/10 text-destructive'
              }`}>
                {stat.trend === 'up' ? '+12%' : '-8%'}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold font-display">
                {t('common.currency')}{stat.value.toLocaleString('en-IN')}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default FinanceOverview;
