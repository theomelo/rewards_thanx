import React from "react";
import {
  Card,
  CardHeader
} from "@javascript/components/ui/card";

export function EmptyRewardsHistory() {
  return (
    <Card className="space-y-6">
      <CardHeader>
        <h3 className="text-lg font-semibold mb-2">
          No Rewards History Yet
        </h3>
        <p className="text-muted-foreground">
          Your reward redemption history will appear here.
        </p>
      </CardHeader>
    </Card>
  )
}
