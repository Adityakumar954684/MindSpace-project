import { Quote } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { getDailyQuote } from '@/utils/quotes';
import { useEffect, useState } from 'react';

const QuoteCard = () => {
  const [quote, setQuote] = useState(getDailyQuote());

  useEffect(() => {
    setQuote(getDailyQuote());
  }, []);

  return (
    <Card className="shadow-glass hover:shadow-glass-hover transition-all duration-300 border-2 bg-gradient-primary/10 backdrop-blur-sm animate-fade-in">
      <CardContent className="pt-6">
        <div className="flex gap-4">
          <div className="flex-shrink-0">
            <div className="rounded-full bg-primary/20 p-3">
              <Quote className="h-6 w-6 text-primary" />
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-lg font-medium leading-relaxed">{quote.text}</p>
            <p className="text-sm text-muted-foreground">— {quote.author}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default QuoteCard;
