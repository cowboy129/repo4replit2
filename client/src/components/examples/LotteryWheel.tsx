import LotteryWheel, { type Prize } from '../LotteryWheel';

const mockPrizes: Prize[] = [
  { id: 1, name: '一杯咖啡', icon: '☕', color: 'hsl(30, 70%, 50%)', description: '提神醒脑的程序员燃料' },
  { id: 2, name: '五彩斑斓的黑', icon: '🎨', color: 'hsl(270, 70%, 50%)', description: '产品经理最爱的配色方案' },
  { id: 3, name: 'Logo放大又缩小', icon: '📏', color: 'hsl(200, 70%, 50%)', description: '薛定谔的设计需求' },
  { id: 4, name: '圆润的棱角', icon: '⚡', color: 'hsl(45, 70%, 50%)', description: '给我一个方的圆形' },
  { id: 5, name: '明天上线', icon: '🚀', color: 'hsl(120, 70%, 50%)', description: '永远都是明天的需求' },
  { id: 6, name: '改个简单需求', icon: '🔧', color: 'hsl(340, 70%, 50%)', description: '只需要改一行代码' },
  { id: 7, name: '不删库跑路证书', icon: '🏆', color: 'hsl(180, 70%, 50%)', description: '程序员的终极承诺' },
  { id: 8, name: '解决Bug锦旗', icon: '🐛', color: 'hsl(15, 70%, 50%)', description: '修Bug修成Bug终结者' },
];

export default function LotteryWheelExample() {
  const handleSpinComplete = (prize: Prize) => {
    console.log('Winner:', prize);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <LotteryWheel prizes={mockPrizes} onSpinComplete={handleSpinComplete} />
    </div>
  );
}
