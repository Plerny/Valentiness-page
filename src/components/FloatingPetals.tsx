import React, { useEffect, useState } from 'react';
interface Petal {
  id: number;
  left: number;
  animationDuration: number;
  delay: number;
  scale: number;
  color: string;
}
export function FloatingPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);
  useEffect(() => {
    // Generate random petals on mount
    const petalCount = 25; // Increased slightly for more variety
    const newPetals: Petal[] = [];
    const colors = [
    '#FADADD',
    '#F8C8D4',
    '#722F37',
    '#8B0000',
    '#2A3F6B',
    '#3D5A8C' // Navy Light (New)
    ];
    for (let i = 0; i < petalCount; i++) {
      newPetals.push({
        id: i,
        left: Math.random() * 100,
        animationDuration: 10 + Math.random() * 15,
        delay: Math.random() * 10,
        scale: 0.5 + Math.random() * 0.5,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    setPetals(newPetals);
  }, []);
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true">

      {petals.map((petal) =>
      <div
        key={petal.id}
        className="petal absolute rounded-full opacity-60"
        style={{
          left: `${petal.left}%`,
          width: '20px',
          height: '20px',
          backgroundColor: petal.color,
          borderRadius: '50% 0 50% 50%',
          transform: `scale(${petal.scale})`,
          animationDuration: `${petal.animationDuration}s`,
          animationDelay: `${petal.delay}s`
        }} />

      )}
    </div>);

}