import { useState } from 'react';
import LotteryWheel, { type Prize } from '@/components/LotteryWheel';
import WinnerModal from '@/components/WinnerModal';
import PrizeCard from '@/components/PrizeCard';
import { Code2 } from 'lucide-react';

const prizes: Prize[] = [
  { id: 1, name: '一杯咖啡', icon: '☕', color: 'hsl(30, 70%, 50%)', description: '提神醒脑的程序员燃料' },
  { id: 2, name: '五彩斑斓的黑', icon: '🎨', color: 'hsl(270, 70%, 50%)', description: '产品经理最爱的配色方案' },
  { id: 3, name: 'Logo放大又缩小', icon: '📏', color: 'hsl(200, 70%, 50%)', description: '薛定谔的设计需求' },
  { id: 4, name: '圆润的棱角', icon: '⚡', color: 'hsl(45, 70%, 50%)', description: '给我一个方的圆形' },
  { id: 5, name: '明天上线', icon: '🚀', color: 'hsl(120, 70%, 50%)', description: '永远都是明天的需求' },
  { id: 6, name: '改个简单需求', icon: '🔧', color: 'hsl(340, 70%, 50%)', description: '只需要改一行代码' },
  { id: 7, name: '不删库跑路证书', icon: '🏆', color: 'hsl(180, 70%, 50%)', description: '程序员的终极承诺' },
  { id: 8, name: '解决Bug锦旗', icon: '🐛', color: 'hsl(15, 70%, 50%)', description: '修Bug修成Bug终结者' },
];

export default function Home() {
  const [winningPrize, setWinningPrize] = useState<Prize | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSpinComplete = (prize: Prize) => {
    setWinningPrize(prize);
    setIsModalOpen(true);
  };

  const handleSpinAgain = () => {
    setIsModalOpen(false);
    setWinningPrize(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
      
      <div className="relative">
        <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Code2 className="w-6 h-6 text-primary" />
              <h1 className="text-xl font-bold font-mono" data-testid="text-header-title">
                1024 程序员节
              </h1>
            </div>
            <div className="text-sm text-muted-foreground font-mono">
              10.24
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 py-8 md:py-12 space-y-16">
          <section className="text-center space-y-4">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-mono mb-2">
              {'<1024 Special Event />'}
            </div>
            <h2 className="text-3xl md:text-5xl font-bold font-mono" data-testid="text-main-title">
              幸运大转盘
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-subtitle">
              转出你的程序员幸运时刻
            </p>
          </section>

          <section className="flex justify-center">
            <LotteryWheel prizes={prizes} onSpinComplete={handleSpinComplete} />
          </section>

          <section className="space-y-8">
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-bold font-mono">{'{ 奖品列表 }'}</h3>
              <p className="text-sm text-muted-foreground">程序员专属奖品，只有懂的人才懂</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
              {prizes.map((prize) => (
                <PrizeCard key={prize.id} prize={prize} />
              ))}
            </div>
          </section>

          <section className="text-center space-y-4 py-8">
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="p-6 rounded-lg bg-card border border-card-border">
                <h3 className="text-lg font-semibold mb-3 font-mono">抽奖规则</h3>
                <ul className="text-sm text-muted-foreground space-y-2 text-left">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">{'>'}</span>
                    <span>点击"开始抽奖"按钮，转动幸运转盘</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">{'>'}</span>
                    <span>转盘停止后，指针指向的奖品即为中奖奖品</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">{'>'}</span>
                    <span>所有奖品均为程序员专属定制，充满趣味</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-0.5">{'>'}</span>
                    <span>可无限次参与抽奖，享受节日快乐</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-border bg-background/80 backdrop-blur-sm mt-16">
          <div className="max-w-7xl mx-auto px-4 py-8 text-center space-y-3">
            <p className="text-sm text-muted-foreground font-mono">
              Made with ❤️ by Developers for 1024
            </p>
            <p className="text-xs text-muted-foreground/60 font-mono">
              {'// console.log("Happy Programmer\'s Day!")'}
            </p>
            <div className="flex justify-center gap-2 text-xs text-muted-foreground font-mono">
              <span>while(true) {'{'} code(); {'}'}</span>
            </div>
          </div>
        </footer>
      </div>

      <WinnerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        prize={winningPrize}
        onSpinAgain={handleSpinAgain}
      />

      <style>{`
        .bg-grid-pattern {
          background-image: 
            linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
            linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}</style>
    </div>
  );
}
