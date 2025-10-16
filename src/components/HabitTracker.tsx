import { useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const HabitTracker = () => {
  const { habits, addHabit, toggleHabit, deleteHabit } = useApp();
  const [newHabit, setNewHabit] = useState('');

  const handleAddHabit = () => {
    if (newHabit.trim()) {
      addHabit(newHabit.trim());
      setNewHabit('');
    }
  };

  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push({
        date: date.toDateString(),
        label: date.toLocaleDateString('en-US', { weekday: 'short' }),
      });
    }
    return days;
  };

  const days = getLast7Days();

  return (
    <Card className="shadow-glass hover:shadow-glass-hover transition-all duration-300 border-2 bg-gradient-card backdrop-blur-sm animate-fade-in-up" style={{ animationDelay: '100ms' }}>
      <CardHeader>
        <CardTitle className="text-xl font-bold">Habit Tracker</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            value={newHabit}
            onChange={(e) => setNewHabit(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddHabit()}
            placeholder="Add a new habit..."
            className="flex-1 rounded-xl border-2 focus-visible:ring-primary"
          />
          <Button
            onClick={handleAddHabit}
            size="icon"
            className="rounded-xl bg-gradient-primary hover:opacity-90 transition-opacity"
          >
            <Plus className="h-5 w-5" />
          </Button>
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {habits.length === 0 ? (
            <p className="text-center text-muted-foreground py-8 text-sm">
              No habits yet. Create one to start tracking! 💪
            </p>
          ) : (
            habits.map((habit, index) => (
              <div
                key={habit.id}
                className="p-4 rounded-xl bg-muted/30 space-y-3 group animate-scale-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{habit.name}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteHabit(habit.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity rounded-lg h-8 w-8 hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex gap-2 justify-between">
                  {days.map((day) => {
                    const isCompleted = habit.completedDays.includes(day.date);
                    return (
                      <button
                        key={day.date}
                        onClick={() => toggleHabit(habit.id, day.date)}
                        className={`flex-1 flex flex-col items-center gap-1 p-2 rounded-lg transition-all duration-200 hover:scale-105 ${
                          isCompleted
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted/50 hover:bg-muted'
                        }`}
                      >
                        <span className="text-xs font-medium">{day.label}</span>
                        {isCompleted && <Check className="h-3 w-3" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default HabitTracker;
