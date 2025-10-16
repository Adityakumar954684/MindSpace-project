import Navbar from '@/components/Navbar';
import QuoteCard from '@/components/QuoteCard';
import DailySummary from '@/components/DailySummary';
import TaskList from '@/components/TaskList';
import HabitTracker from '@/components/HabitTracker';
import FocusTimer from '@/components/FocusTimer';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-6 max-w-7xl mx-auto">
          {/* Quote Section */}
          <div className="mb-8">
            <QuoteCard />
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Summary */}
            <div className="lg:col-span-1">
              <DailySummary />
            </div>

            {/* Middle Column - Tasks */}
            <div className="lg:col-span-1">
              <TaskList />
            </div>

            {/* Right Column - Timer */}
            <div className="lg:col-span-1">
              <FocusTimer />
            </div>
          </div>

          {/* Habits Section */}
          <div className="mt-6">
            <HabitTracker />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
