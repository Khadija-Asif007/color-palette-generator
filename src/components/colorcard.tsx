"use client";

import { useState } from "react";

interface ColorCardProps {
  color: string;
}

export default function ColorCard({ color }: ColorCardProps) {
  const [copied, setCopied] = useState(false);

  const copyHex = () => {
    navigator.clipboard.writeText(color);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };

  return (
    <div
      className="w-24 h-24 rounded-md flex items-center justify-center cursor-pointer text-white font-bold shadow-md"
      style={{ backgroundColor: color }}
      onClick={copyHex}
    >
      {copied ? "Copied!" : color}
    </div>
  );
}
