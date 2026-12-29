
"use client";

const lights = [
  "#D8B66A",
  "#761F2B",
  "#EAF2F4",
  "#D8B66A",
  "#761F2B",
  "#EAF2F4",
  "#D8B66A",
  "#761F2B",
  "#EAF2F4",
  "#D8B66A",
  "#761F2B",
  "#EAF2F4",
];

export default function ChristmasLights() {
  return (
    <div className="lights-container" aria-hidden="true">
      <div className="lights-wire" />

      {lights.map((color, index) => (
        <span
          key={index}
          className="christmas-bulb"
          style={{
            left: `${index * 8.5 + 2}%`,
            backgroundColor: color,
            animationDelay: `${index * 0.18}s`,
          }}
        />
      ))}
    </div>
  );
}
