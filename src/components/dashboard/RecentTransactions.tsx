import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFinance } from '@/contexts/FinanceContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

const categoryIcons: Record<string, string> = {
  food: '🍽️',
  transport: '🚌',
  utilities: '💡',
  health: '🏥',
  education: '📚',
  shopping: '🛍️',
  entertainment: '🎬',
  savings: '🐷',
  job: '💼',
  business: '🏪',
  skills: '✂️',
  govt: '🏛️',
};

const RecentTransactions: React.FC = () => {
  const { t } = useLanguage();
  const { transactions } = useFinance();

  const recentTransactions = transactions.slice(0, 6);

  return (
    <Card className="border-0 shadow-card">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg font-display">{t('dashboard.recentTransactions')}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {recentTransactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-card flex items-center justify-center text-xl shadow-sm">
                  {categoryIcons[transaction.category] || '💰'}
                </div>
                <div>
                  <p className="font-medium text-sm">{transaction.description}</p>
                  <p className="text-xs text-muted-foreground">
                    {format(transaction.date, 'dd MMM yyyy')}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-semibold ${
                  transaction.type === 'income' ? 'text-success' : 'text-destructive'
                }`}>
                  {transaction.type === 'income' ? '+' : '-'}
                  {t('common.currency')}{transaction.amount.toLocaleString('en-IN')}
                </p>
                <Badge 
                  variant="secondary" 
                  className={`text-xs ${
                    transaction.type === 'income' 
                      ? 'bg-success/10 text-success' 
                      : 'bg-destructive/10 text-destructive'
                  }`}
                >
                  {t(`category.${transaction.category}`)}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default RecentTransactions;
