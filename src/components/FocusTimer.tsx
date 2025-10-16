import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';

const FocusTimer = () => {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [initialMinutes, setInitialMinutes] = useState(25);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && (minutes > 0 || seconds > 0)) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            setIsActive(false);
            toast.success('Timer Complete!', {
              description: 'Great job! Time for a break. 🎉',
            });
            return;
          }
          setMinutes(minutes - 1);
          setSeconds(59);
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, minutes, seconds]);

  const handleStart = () => {
    if (minutes === 0 && seconds === 0) {
      setMinutes(initialMinutes);
    }
    setIsActive(true);
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleReset = () => {
    setIsActive(false);
    setMinutes(initialMinutes);
    setSeconds(0);
  };

  const handleSetMinutes = (value: string) => {
    const num = parseInt(value) || 0;
    if (!isActive) {
      setInitialMinutes(num);
      setMinutes(num);
    }
  };

  const progress = ((initialMinutes * 60 - (minutes * 60 + seconds)) / (initialMinutes * 60)) * 100;

  return (
    <Card className="shadow-glass hover:shadow-glass-hover transition-all duration-300 border-2 bg-gradient-card backdrop-blur-sm animate-fade-in-up" style={{ animationDelay: '200ms' }}>
      <CardHeader>
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <Timer className="h-5 w-5" />
          Focus Timer
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-muted"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="url(#gradient)"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 88}`}
                strokeDashoffset={`${2 * Math.PI * 88 * (1 - progress / 100)}`}
                className="transition-all duration-1000 ease-linear"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(262 83% 58%)" />
                  <stop offset="100%" stopColor="hsl(180 82% 55%)" />
                </linearGradient>
              </defs>
            </svg>
            <div className="text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>
          </div>

          {!isActive && minutes === initialMinutes && seconds === 0 && (
            <div className="w-full max-w-xs">
              <Input
                type="number"
                value={initialMinutes}
                onChange={(e) => handleSetMinutes(e.target.value)}
                placeholder="Minutes"
                className="text-center rounded-xl border-2 focus-visible:ring-primary"
                min="1"
                max="120"
              />
            </div>
          )}

          <div className="flex gap-3">
            {!isActive ? (
              <Button
                onClick={handleStart}
                size="lg"
                className="rounded-xl bg-gradient-primary hover:opacity-90 transition-opacity gap-2 px-8"
              >
                <Play className="h-5 w-5" />
                Start
              </Button>
            ) : (
              <Button
                onClick={handlePause}
                size="lg"
                variant="outline"
                className="rounded-xl border-2 gap-2 px-8"
              >
                <Pause className="h-5 w-5" />
                Pause
              </Button>
            )}
            <Button
              onClick={handleReset}
              size="lg"
              variant="outline"
              className="rounded-xl border-2"
            >
              <RotateCcw className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default FocusTimer;
