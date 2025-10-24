import PrizeCard from '../PrizeCard';
import type { Prize } from '../LotteryWheel';

const mockPrizes: Prize[] = [
  { id: 1, name: '一杯咖啡', icon: '☕', color: 'hsl(30, 70%, 50%)', description: '提神醒脑的程序员燃料' },
  { id: 2, name: '五彩斑斓的黑', icon: '🎨', color: 'hsl(270, 70%, 50%)', description: '产品经理最爱的配色方案' },
  { id: 3, name: 'Logo放大又缩小', icon: '📏', color: 'hsl(200, 70%, 50%)', description: '薛定谔的设计需求' },
  { id: 4, name: '圆润的棱角', icon: '⚡', color: 'hsl(45, 70%, 50%)', description: '给我一个方的圆形' },
];

export default function PrizeCardExample() {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {mockPrizes.map((prize) => (
          <PrizeCard key={prize.id} prize={prize} />
        ))}
      </div>
    </div>
  );
}
