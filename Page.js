"use client";

import { useEffect, useState } from "react";

const levels = [
  {
    name: "Beginner 🥋",
    stance: "Hands up, chin down, feet shoulder-width apart",
    drills: [
      "Step Forward & Back",
      "Basic Left-Right Shuffle",
      "Static Guard Movement"
    ],
  },
  {
    name: "Intermediate 🥊",
    stance: "Balanced stance, light bounce, guard active",
    drills: [
      "Angle Step (45° movement)",
      "Pivot Drill (lead foot pivot)",
      "Lateral Circle Movement"
    ],
  },
  {
    name: "Advanced 🔥",
    stance: "Explosive movement, feints, defensive flow",
    drills: [
      "Switch Step + Strike Entry",
      "L-Shape Movement Drill",
      "Random Direction Reaction Drill"
    ],
  },
];

export default function Home() {
  const [level, setLevel] = useState(0);
  const [drillIndex, setDrillIndex] = useState(0);
  const [active, setActive] = useState(false);
  const [position, setPosition] = useState({ x: 50, y: 50 });

  const current = levels[level];

  // animation loop
  useEffect(() => {
    let interval;
    if (active) {
      interval = setInterval(() => {
        setPosition((p) => {
          const move = 10 + level * 5;

          const directions = [
            { x: 0, y: -move }, // forward
            { x: 0, y: move },  // back
            { x: -move, y: 0 }, // left
            { x: move, y: 0 },  // right
          ];

          const d = directions[Math.floor(Math.random() * directions.length)];

          return {
            x: Math.max(10, Math.min(90, p.x + d.x)),
            y: Math.max(10, Math.min(90, p.y + d.y)),
          };
        });
      }, 700);
    }

    return () => clearInterval(interval);
  }, [active, level]);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🥊 MMA Footwork Trainer</h1>

      {/* LEVEL SELECT */}
      <div style={styles.row}>
        {levels.map((l, i) => (
          <button
            key={i}
            onClick={() => {
              setLevel(i);
              setDrillIndex(0);
              setActive(false);
              setPosition({ x: 50, y: 50 });
            }}
            style={{
              ...styles.button,
              background: i === level ? "#ff3b3b" : "#222",
            }}
          >
            {l.name}
          </button>
        ))}
      </div>

      {/* STANCE INFO */}
      <div style={styles.card}>
        <h2>Current Stance 🧠</h2>
        <p>{current.stance}</p>
      </div>

      {/* DRILL DISPLAY */}
      <div style={styles.card}>
        <h2>Drill 🦶</h2>
        <p style={{ fontSize: 18 }}>
          {current.drills[drillIndex]}
        </p>

        <div style={styles.row}>
          <button
            style={styles.button}
            onClick={() =>
              setDrillIndex((d) =>
                d === current.drills.length - 1 ? 0 : d + 1
              )
            }
          >
            Next Drill
          </button>

          <button
            style={{
              ...styles.button,
              background: active ? "#ffcc00" : "#0f0",
            }}
            onClick={() => setActive(!active)}
          >
            {active ? "Stop" : "Start"}
          </button>
        </div>
      </div>

      {/* TRAINING AREA */}
      <div style={styles.arena}>
        <div
          style={{
            ...styles.fighter,
            left: `${position.x}%`,
            top: `${position.y}%`,
          }}
        />
        <p style={styles.arenaText}>Move Zone</p>
      </div>

      {/* FOOTWORK GUIDE */}
      <div style={styles.card}>
        <h2>Focus Points ⚡</h2>
        <ul>
          <li>Keep your center of gravity low</li>
          <li>Never cross feet when moving</li>
          <li>Always return to guard position</li>
          <li>Stay light on the balls of your feet</li>
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial",
    background: "#0b0b0b",
    color: "white",
    minHeight: "100vh",
    padding: 20,
  },
  title: {
    textAlign: "center",
    marginBottom: 20,
  },
  row: {
    display: "flex",
    gap: 10,
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: 20,
  },
  button: {
    padding: "10px 15px",
    border: "none",
    borderRadius: 10,
    color: "white",
    cursor: "pointer",
    background: "#222",
  },
  card: {
    background: "#161616",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
  },
  arena: {
    position: "relative",
    height: 250,
    background: "#111",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 15,
  },
  fighter: {
    position: "absolute",
    width: 20,
    height: 20,
    borderRadius: "50%",
    background: "red",
    transition: "0.3s linear",
  },
  arenaText: {
    position: "absolute",
    bottom: 10,
    left: 10,
    fontSize: 12,
    opacity: 0.6,
  },
};
