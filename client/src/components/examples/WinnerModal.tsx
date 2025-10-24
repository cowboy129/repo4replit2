import { useState } from 'react';
import WinnerModal from '../WinnerModal';
import { Button } from '@/components/ui/button';
import type { Prize } from '../LotteryWheel';

const mockPrize: Prize = {
  id: 2,
  name: '五彩斑斓的黑',
  icon: '🎨',
  color: 'hsl(270, 70%, 50%)',
  description: '产品经理最爱的配色方案',
};

export default function WinnerModalExample() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Button onClick={() => setIsOpen(true)}>
        Open Winner Modal
      </Button>
      <WinnerModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        prize={mockPrize}
        onSpinAgain={() => {
          console.log('Spin again clicked');
          setIsOpen(false);
        }}
      />
    </div>
  );
}
