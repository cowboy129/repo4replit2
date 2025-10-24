import { useState, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';

export interface Prize {
  id: number;
  name: string;
  icon: string;
  color: string;
  description: string;
}

interface LotteryWheelProps {
  prizes: Prize[];
  onSpinComplete: (prize: Prize) => void;
}

export default function LotteryWheel({ prizes, onSpinComplete }: LotteryWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const controls = useAnimation();
  const currentRotation = useRef(0);

  const segmentAngle = 360 / prizes.length;

  const handleSpin = async () => {
    if (isSpinning) return;

    setIsSpinning(true);
    const winnerIndex = Math.floor(Math.random() * prizes.length);
    const baseRotations = 1440 + 720;
    const targetAngle = winnerIndex * segmentAngle;
    const finalRotation = baseRotations + (360 - targetAngle);

    await controls.start({
      rotate: currentRotation.current + finalRotation,
      transition: {
        duration: 4,
        ease: [0.17, 0.67, 0.35, 0.96],
      },
    });

    currentRotation.current += finalRotation;
    setIsSpinning(false);
    onSpinComplete(prizes[winnerIndex]);
  };

  return (
    <div className="relative flex flex-col items-center gap-8">
      <div className="relative w-[380px] h-[380px] md:w-[480px] md:h-[480px] lg:w-[560px] lg:h-[560px]">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 blur-2xl" />
        
        <div className="relative w-full h-full rounded-full shadow-2xl overflow-hidden border-4 border-primary/30">
          <motion.div
            className="w-full h-full relative"
            animate={controls}
            style={{ transformOrigin: 'center center' }}
          >
            <svg viewBox="0 0 200 200" className="w-full h-full">
              {prizes.map((prize, index) => {
                const startAngle = (index * segmentAngle - 90) * (Math.PI / 180);
                const endAngle = ((index + 1) * segmentAngle - 90) * (Math.PI / 180);
                const largeArcFlag = segmentAngle > 180 ? 1 : 0;

                const x1 = 100 + 100 * Math.cos(startAngle);
                const y1 = 100 + 100 * Math.sin(startAngle);
                const x2 = 100 + 100 * Math.cos(endAngle);
                const y2 = 100 + 100 * Math.sin(endAngle);

                const textAngle = (index * segmentAngle + segmentAngle / 2) * (Math.PI / 180);
                const textRadius = 65;
                const textX = 100 + textRadius * Math.cos(textAngle - Math.PI / 2);
                const textY = 100 + textRadius * Math.sin(textAngle - Math.PI / 2);
                const rotation = index * segmentAngle + segmentAngle / 2;

                return (
                  <g key={prize.id}>
                    <path
                      d={`M 100 100 L ${x1} ${y1} A 100 100 0 ${largeArcFlag} 1 ${x2} ${y2} Z`}
                      fill={prize.color}
                      stroke="hsl(var(--background))"
                      strokeWidth="1"
                      className="transition-opacity hover:opacity-90"
                    />
                    <text
                      x={textX}
                      y={textY}
                      fontSize="7"
                      fontWeight="600"
                      fill="white"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      transform={`rotate(${rotation}, ${textX}, ${textY})`}
                      className="pointer-events-none select-none font-mono"
                    >
                      <tspan x={textX} dy="-4" fontSize="10">{prize.icon}</tspan>
                      <tspan x={textX} dy="8" fontSize="5.5">{prize.name}</tspan>
                    </text>
                  </g>
                );
              })}
            </svg>
          </motion.div>

          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[24px] border-t-destructive drop-shadow-lg z-10" />
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 md:w-20 md:h-20 rounded-full bg-background border-4 border-primary shadow-xl flex items-center justify-center z-20">
          <span className="text-2xl md:text-3xl font-bold text-primary">1024</span>
        </div>
      </div>

      <button
        onClick={handleSpin}
        disabled={isSpinning}
        data-testid="button-spin"
        className={`px-12 py-5 rounded-xl text-lg font-semibold bg-primary text-primary-foreground border border-primary-border shadow-lg transition-all ${
          isSpinning
            ? 'opacity-50 cursor-not-allowed'
            : 'hover-elevate active-elevate-2 hover:shadow-xl'
        }`}
      >
        {isSpinning ? '⏳ 抽奖中...' : '🎲 开始抽奖'}
      </button>

      <div className="text-center space-y-1">
        <p className="text-sm text-muted-foreground font-mono">
          {'<'}点击按钮转动轮盘{' />'}
        </p>
        <p className="text-xs text-muted-foreground/60 font-mono">
          0b1111111111 · Binary for 1023
        </p>
      </div>
    </div>
  );
}
