export const quotes = [
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "Focus on being productive instead of busy.", author: "Tim Ferriss" },
  { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
  { text: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Your time is limited, don't waste it living someone else's life.", author: "Steve Jobs" },
  { text: "Productivity is never an accident. It is always the result of commitment.", author: "Paul J. Meyer" },
  { text: "Either you run the day or the day runs you.", author: "Jim Rohn" },
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { text: "Action is the foundational key to all success.", author: "Pablo Picasso" },
  { text: "Small daily improvements are the key to staggering long-term results.", author: "Unknown" },
  { text: "You can't build a reputation on what you're going to do.", author: "Henry Ford" },
  { text: "Do something today that your future self will thank you for.", author: "Sean Patrick Flanery" },
];

export const getRandomQuote = () => {
  return quotes[Math.floor(Math.random() * quotes.length)];
};

export const getDailyQuote = () => {
  const today = new Date().toDateString();
  const savedDate = localStorage.getItem('mindspace-quote-date');
  const savedQuote = localStorage.getItem('mindspace-daily-quote');
  
  if (savedDate === today && savedQuote) {
    return JSON.parse(savedQuote);
  }
  
  const quote = getRandomQuote();
  localStorage.setItem('mindspace-quote-date', today);
  localStorage.setItem('mindspace-daily-quote', JSON.stringify(quote));
  return quote;
};
