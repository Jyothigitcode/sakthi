import React, { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFinance } from '@/contexts/FinanceContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { format } from 'date-fns';
import { Trash2 } from 'lucide-react';

const categoryIcons: Record<string, string> = {
  food: '🍽️',
  transport: '🚌',
  utilities: '💡',
  health: '🏥',
  education: '📚',
  shopping: '🛍️',
  entertainment: '🎬',
};

const Expenses: React.FC = () => {
  const { t } = useLanguage();
  const { transactions, deleteTransaction, getTotalExpenses } = useFinance();
  const [activeTab, setActiveTab] = useState('all');

  const expenses = transactions.filter(t => t.type === 'expense');
  
  const filteredExpenses = activeTab === 'all' 
    ? expenses 
    : expenses.filter(e => e.category === activeTab);

  const categoryTotals = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {} as Record<string, number>);

  return (
    <Layout>
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-8 animate-slide-up">
            <h1 className="font-display text-3xl font-bold mb-2">
              {t('nav.expenses')} 💸
            </h1>
            <p className="text-muted-foreground">
              Track and manage your spending
            </p>
          </div>

          {/* Total Expenses Card */}
          <Card className="mb-6 border-0 gradient-warm text-primary-foreground shadow-glow animate-slide-up">
            <CardContent className="p-6">
              <p className="text-sm opacity-80 mb-1">{t('dashboard.expense')}</p>
              <p className="text-4xl font-bold font-display">
                {t('common.currency')}{getTotalExpenses().toLocaleString('en-IN')}
              </p>
            </CardContent>
          </Card>

          {/* Category Breakdown */}
          <Card className="mb-6 border-0 shadow-card animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <CardHeader>
              <CardTitle className="text-lg font-display">By Category</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(categoryTotals).map(([category, total]) => (
                  <div key={category} className="p-4 rounded-xl bg-muted/50 text-center">
                    <div className="text-2xl mb-2">{categoryIcons[category]}</div>
                    <p className="text-sm text-muted-foreground">{t(`category.${category}`)}</p>
                    <p className="font-semibold">{t('common.currency')}{total.toLocaleString('en-IN')}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Expense List */}
          <Card className="border-0 shadow-card animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <CardHeader>
              <CardTitle className="text-lg font-display">All Expenses</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="mb-4 flex-wrap h-auto gap-2">
                  <TabsTrigger value="all">All</TabsTrigger>
                  {Object.keys(categoryIcons).map((cat) => (
                    <TabsTrigger key={cat} value={cat} className="gap-1">
                      {categoryIcons[cat]} {t(`category.${cat}`)}
                    </TabsTrigger>
                  ))}
                </TabsList>

                <TabsContent value={activeTab}>
                  <div className="space-y-3">
                    {filteredExpenses.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">No expenses found</p>
                    ) : (
                      filteredExpenses.map((expense) => (
                        <div
                          key={expense.id}
                          className="flex items-center justify-between p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-card flex items-center justify-center text-2xl shadow-sm">
                              {categoryIcons[expense.category] || '💰'}
                            </div>
                            <div>
                              <p className="font-medium">{expense.description}</p>
                              <div className="flex items-center gap-2">
                                <p className="text-sm text-muted-foreground">
                                  {format(expense.date, 'dd MMM yyyy')}
                                </p>
                                <Badge variant="secondary" className="text-xs bg-destructive/10 text-destructive">
                                  {t(`category.${expense.category}`)}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <p className="font-semibold text-destructive">
                              -{t('common.currency')}{expense.amount.toLocaleString('en-IN')}
                            </p>
                            <Button 
                              variant="ghost" 
                              size="icon"
                              onClick={() => deleteTransaction(expense.id)}
                              className="text-muted-foreground hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Expenses;
