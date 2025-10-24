import { Card, CardContent } from '@/components/ui/card';
import type { Prize } from './LotteryWheel';

interface PrizeCardProps {
  prize: Prize;
}

export default function PrizeCard({ prize }: PrizeCardProps) {
  return (
    <Card className="hover-elevate transition-all" data-testid={`card-prize-${prize.id}`}>
      <CardContent className="p-6 text-center space-y-3">
        <div className="text-5xl mb-2">{prize.icon}</div>
        <h3 className="font-semibold font-mono text-sm" data-testid={`text-prize-name-${prize.id}`}>
          {prize.name}
        </h3>
        <p className="text-xs text-muted-foreground" data-testid={`text-prize-desc-${prize.id}`}>
          {prize.description}
        </p>
      </CardContent>
    </Card>
  );
}
