import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { Prize } from './LotteryWheel';
import { motion } from 'framer-motion';

interface WinnerModalProps {
  isOpen: boolean;
  onClose: () => void;
  prize: Prize | null;
  onSpinAgain: () => void;
}

export default function WinnerModal({ isOpen, onClose, prize, onSpinAgain }: WinnerModalProps) {
  if (!prize) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="modal-winner">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{
                background: `hsl(${Math.random() * 360}, 70%, 60%)`,
                left: `${Math.random() * 100}%`,
                top: -10,
              }}
              animate={{
                y: [0, 400],
                x: [0, (Math.random() - 0.5) * 100],
                rotate: [0, 360],
                opacity: [1, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold">
            🎉 恭喜中奖！
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center gap-6 py-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="text-8xl"
          >
            {prize.icon}
          </motion.div>

          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold font-mono" data-testid="text-prize-name">
              {prize.name}
            </h3>
            <p className="text-muted-foreground text-sm" data-testid="text-prize-description">
              {prize.description}
            </p>
          </div>

          <div className="w-full space-y-3">
            <Button
              onClick={onSpinAgain}
              className="w-full"
              size="lg"
              data-testid="button-spin-again"
            >
              🎲 再抽一次
            </Button>
            <Button
              onClick={onClose}
              variant="outline"
              className="w-full"
              size="lg"
              data-testid="button-close-modal"
            >
              关闭
            </Button>
          </div>

          <div className="text-center text-xs text-muted-foreground font-mono">
            {'// 1024 Programmer\'s Day'}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
