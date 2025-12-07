import React from 'react';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFinance } from '@/contexts/FinanceContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { Trash2 } from 'lucide-react';

const categoryIcons: Record<string, string> = {
  job: '💼',
  business: '🏪',
  skills: '✂️',
  govt: '🏛️',
};

const Income: React.FC = () => {
  const { t } = useLanguage();
  const { transactions, deleteTransaction, getTotalIncome } = useFinance();

  const incomes = transactions.filter(t => t.type === 'income');

  const categoryTotals = incomes.reduce((acc, income) => {
    acc[income.category] = (acc[income.category] || 0) + income.amount;
    return acc;
  }, {} as Record<string, number>);

  return (
    <Layout>
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8 animate-slide-up">
            <h1 className="font-display text-3xl font-bold mb-2">
              {t('nav.income')} 💰
            </h1>
            <p className="text-muted-foreground">
              Track all your income sources
            </p>
          </div>

          {/* Total Income Card */}
          <Card className="mb-6 border-0 gradient-success text-primary-foreground shadow-glow animate-slide-up">
            <CardContent className="p-6">
              <p className="text-sm opacity-80 mb-1">{t('dashboard.income')}</p>
              <p className="text-4xl font-bold font-display">
                {t('common.currency')}{getTotalIncome().toLocaleString('en-IN')}
              </p>
            </CardContent>
          </Card>

          {/* Income Sources */}
          <Card className="mb-6 border-0 shadow-card animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <CardHeader>
              <CardTitle className="text-lg font-display">Income Sources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(categoryTotals).map(([category, total]) => (
                  <div key={category} className="p-4 rounded-xl bg-success/10 text-center">
                    <div className="text-2xl mb-2">{categoryIcons[category]}</div>
                    <p className="text-sm text-muted-foreground">{t(`category.${category}`)}</p>
                    <p className="font-semibold text-success">{t('common.currency')}{total.toLocaleString('en-IN')}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Income List */}
          <Card className="border-0 shadow-card animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <CardHeader>
              <CardTitle className="text-lg font-display">All Income</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {incomes.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">No income recorded</p>
                ) : (
                  incomes.map((income) => (
                    <div
                      key={income.id}
                      className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center text-2xl shadow-sm">
                          {categoryIcons[income.category] || '💰'}
                        </div>
                        <div>
                          <p className="font-medium">{income.description}</p>
                          <div className="flex items-center gap-2">
                            <p className="text-sm text-muted-foreground">
                              {format(income.date, 'dd MMM yyyy')}
                            </p>
                            <Badge variant="secondary" className="text-xs bg-success/10 text-success">
                              {t(`category.${income.category}`)}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <p className="font-semibold text-success">
                          +{t('common.currency')}{income.amount.toLocaleString('en-IN')}
                        </p>
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => deleteTransaction(income.id)}
                          className="text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Income;
