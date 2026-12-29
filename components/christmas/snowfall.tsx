
"use client";

const snowflakes = Array.from({ length: 45 }, (_, i) => ({
  id: i,
  left: (i * 37 + 11) % 100,
  delay: (i * 7) % 15,
  duration: 9 + ((i * 3) % 12),
  size: 2 + (i % 5),
  opacity: 0.25 + (i % 5) * 0.12,
}));

export default function Snowfall() {
  return (
    <div className="snow-container" aria-hidden="true">
      {snowflakes.map((snow) => (
        <span
          key={snow.id}
          className="snowflake"
          style={{
            left: `${snow.left}%`,
            animationDelay: `${-snow.delay}s`,
            animationDuration: `${snow.duration}s`,
            width: `${snow.size}px`,
            height: `${snow.size}px`,
            opacity: snow.opacity,
          }}
        />
      ))}
    </div>
  );
}
