import { useEffect, useState } from 'react';

function AnimatedCounter({ value }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (value === 0) {
      setDisplay(0);
      return;
    }
    let start = 0;
    const duration = 600;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value]);

  return <span>{display}</span>;
}

export default function Dashboard({ stats }) {
  const cards = [
    {
      id: 'stat-total',
      label: 'Total Books',
      value: stats.total,
      icon: '📖',
      modifier: 'total',
    },
    {
      id: 'stat-favorites',
      label: 'Favorites',
      value: stats.favorites,
      icon: '❤️',
      modifier: 'favorites',
    },
    {
      id: 'stat-reading',
      label: 'Currently Reading',
      value: stats.reading,
      icon: '📕',
      modifier: 'reading',
    },
    {
      id: 'stat-completed',
      label: 'Completed',
      value: stats.completed,
      icon: '✅',
      modifier: 'completed',
    },
  ];

  return (
    <section className="dashboard" id="dashboard-section">
      <h1 className="dashboard__title">Dashboard</h1>
      <div className="dashboard__grid">
        {cards.map((card) => (
          <div key={card.id} id={card.id} className={`stat-card stat-card--${card.modifier}`}>
            <div className="stat-card__icon">{card.icon}</div>
            <div className="stat-card__value">
              <AnimatedCounter value={card.value} />
            </div>
            <div className="stat-card__label">{card.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
