import { Trophy, Target, Zap } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Card, CardContent } from '@/components/ui/card';

const DailySummary = () => {
  const { tasks, habits } = useApp();

  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const taskPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const today = new Date().toDateString();
  const completedHabitsToday = habits.filter(h => 
    h.completedDays.includes(today)
  ).length;

  const getMessage = () => {
    if (taskPercentage === 100 && totalTasks > 0) {
      return "Amazing work! All tasks completed! 🎉";
    } else if (taskPercentage >= 75) {
      return "You're crushing it today! Keep going! 💪";
    } else if (taskPercentage >= 50) {
      return "Great progress! You're halfway there! 🚀";
    } else if (taskPercentage > 0) {
      return "Nice start! Keep the momentum going! ⭐";
    } else if (totalTasks > 0) {
      return "Ready to tackle your tasks? Let's go! 🔥";
    } else {
      return "Add some tasks to get started! 📝";
    }
  };

  return (
    <Card className="shadow-glass border-2 bg-gradient-card backdrop-blur-sm animate-fade-in-up" style={{ animationDelay: '50ms' }}>
      <CardContent className="pt-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="rounded-full bg-primary/20 p-2">
              <Trophy className="h-5 w-5 text-primary" />
            </div>
            <h3 className="font-bold text-lg">Daily Summary</h3>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Tasks Completed</span>
              </div>
              <span className="text-sm font-bold text-primary">
                {completedTasks} / {totalTasks}
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-secondary" />
                <span className="text-sm font-medium">Habits Today</span>
              </div>
              <span className="text-sm font-bold text-secondary">
                {completedHabitsToday} / {habits.length}
              </span>
            </div>
          </div>

          <div className="mt-4 p-4 rounded-lg bg-gradient-primary/10 border border-primary/20">
            <p className="text-center font-medium text-sm">{getMessage()}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DailySummary;
