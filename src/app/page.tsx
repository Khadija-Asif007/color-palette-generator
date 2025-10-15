"use client";

import { useState } from "react";
import ColorCard from "@/components/colorcard";

export default function HomePage() {
  const [baseColor, setBaseColor] = useState("#ff0000");
  const [palette, setPalette] = useState<string[]>([]);

  const generatePalette = () => {
    // Simple complementary palette generator
    const hex = baseColor.replace("#", "");
    const r = 255 - parseInt(hex.substring(0, 2), 16);
    const g = 255 - parseInt(hex.substring(2, 4), 16);
    const b = 255 - parseInt(hex.substring(4, 6), 16);
    setPalette([baseColor, `#${r.toString(16).padStart(2,"0")}${g.toString(16).padStart(2,"0")}${b.toString(16).padStart(2,"0")}`]);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <h1 className="text-3xl font-bold">Color Palette Generator</h1>

      <input
        type="color"
        value={baseColor}
        onChange={(e) => setBaseColor(e.target.value)}
        className="w-24 h-12 cursor-pointer rounded-md border-none"
      />

      <button
        onClick={generatePalette}
        className="px-4 py-2 bg-purple-500 rounded-md hover:bg-purple-600"
      >
        Generate Palette
      </button>

      <div className="flex gap-4 mt-4">
        {palette.map((color) => (
          <ColorCard key={color} color={color} />
        ))}
      </div>
    </div>
  );
}
