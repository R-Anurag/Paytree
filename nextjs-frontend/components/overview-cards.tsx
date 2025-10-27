import { Card, CardContent } from "@/components/ui/card";

interface OverviewCardsProps {
  stats: {
    collectedAmount: number;
    capturedCount: number;
    refundAmount: number;
    refundCount: number;
    disputeAmount: number;
    openDisputes: number;
    underReviewDisputes: number;
    failedCount: number;
  };
}

export function OverviewCards({ stats }: OverviewCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Collected Amount</p>
            <p className="text-2xl font-bold text-foreground">${stats.collectedAmount.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">from {stats.capturedCount} captured payments</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Refunds</p>
            <p className="text-2xl font-bold text-foreground">${stats.refundAmount.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">{stats.refundCount} processed</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Disputes</p>
              <button className="text-xs text-primary hover:underline">View All →</button>
            </div>
            <p className="text-2xl font-bold text-foreground">${stats.disputeAmount.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground">
              {stats.openDisputes} open • {stats.underReviewDisputes} under-review
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Failed</p>
            <p className="text-2xl font-bold text-foreground">{stats.failedCount}</p>
            <p className="text-xs text-muted-foreground">payments</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
