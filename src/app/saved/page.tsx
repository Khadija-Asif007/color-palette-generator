"use client";

import { useState, useEffect } from "react";
import ColorCard from "@/components/colorcard";

export default function SavedPage() {
  const [palettes, setPalettes] = useState<string[][]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("palettes");
    if (saved) setPalettes(JSON.parse(saved));
  }, []);

  return (
    <div className="flex flex-col items-center gap-6">
      <h1 className="text-3xl font-bold">Saved Palettes</h1>

      {palettes.length === 0 && <p>No saved palettes yet.</p>}

      <div className="flex flex-wrap gap-4">
        {palettes.map((palette, i) => (
          <div key={i} className="flex gap-2">
            {palette.map((color) => (
              <ColorCard key={color} color={color} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
