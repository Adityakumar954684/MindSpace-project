import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdDate: string;
}

export interface Habit {
  id: string;
  name: string;
  completedDays: string[];
}

interface AppContextType {
  tasks: Task[];
  habits: Habit[];
  theme: 'light' | 'dark';
  addTask: (text: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  addHabit: (name: string) => void;
  toggleHabit: (id: string, date: string) => void;
  deleteHabit: (id: string) => void;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const savedTasks = localStorage.getItem('mindspace-tasks');
    const savedHabits = localStorage.getItem('mindspace-habits');
    const savedTheme = localStorage.getItem('mindspace-theme');
    
    if (savedTasks) setTasks(JSON.parse(savedTasks));
    if (savedHabits) setHabits(JSON.parse(savedHabits));
    if (savedTheme) {
      setTheme(savedTheme as 'light' | 'dark');
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }

    // Check for date change and reset tasks if needed
    const today = new Date().toDateString();
    const lastDate = localStorage.getItem('mindspace-last-date');
    if (lastDate && lastDate !== today) {
      const resetTasks = tasks.map(task => ({ ...task, completed: false }));
      setTasks(resetTasks);
      localStorage.setItem('mindspace-tasks', JSON.stringify(resetTasks));
    }
    localStorage.setItem('mindspace-last-date', today);
  }, []);

  useEffect(() => {
    localStorage.setItem('mindspace-tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('mindspace-habits', JSON.stringify(habits));
  }, [habits]);

  const addTask = (text: string) => {
    const newTask: Task = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdDate: new Date().toDateString(),
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const addHabit = (name: string) => {
    const newHabit: Habit = {
      id: Date.now().toString(),
      name,
      completedDays: [],
    };
    setHabits([...habits, newHabit]);
  };

  const toggleHabit = (id: string, date: string) => {
    setHabits(habits.map(habit => {
      if (habit.id === id) {
        const completedDays = habit.completedDays.includes(date)
          ? habit.completedDays.filter(d => d !== date)
          : [...habit.completedDays, date];
        return { ...habit, completedDays };
      }
      return habit;
    }));
  };

  const deleteHabit = (id: string) => {
    setHabits(habits.filter(habit => habit.id !== id));
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.classList.toggle('dark');
    localStorage.setItem('mindspace-theme', newTheme);
  };

  return (
    <AppContext.Provider value={{
      tasks,
      habits,
      theme,
      addTask,
      toggleTask,
      deleteTask,
      addHabit,
      toggleHabit,
      deleteHabit,
      toggleTheme,
    }}>
      {children}
    </AppContext.Provider>
  );
};
