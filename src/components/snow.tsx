"use client";
import { useEffect, useState } from "react";
import { IconSnowflake } from "@tabler/icons-react";

export default function Snow() {
  const [flakes, setFlakes] = useState<any[]>([]);

  useEffect(() => {
    const totalFlakes = 50; // Icons are detailed, so we need fewer than dots
    const arr = [];

    for (let i = 0; i < totalFlakes; i++) {
      arr.push({
        id: i,
        size: Math.random() * 10 + 15, // Sizes between 15px and 25px
        left: Math.random() * 100,
        delay: Math.random() * -20, // Negative delay so they start already falling
        duration: Math.random() * 10 + 10,
        drift: Math.random() * 40 - 20,
      });
    }
    setFlakes(arr);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {flakes.map((flake) => (
        <div
          key={flake.id}
          className="snowflake"
          style={
            {
              left: flake.left + "%",
              animationDelay: flake.delay + "s",
              animationDuration: flake.duration + "s",
              "--drift": flake.drift + "px",
            } as any
          }
        >
          {/* We set the size on the Icon, NOT the div */}
          <IconSnowflake size={flake.size} stroke={1} />
        </div>
      ))}
    </div>
  );
}
