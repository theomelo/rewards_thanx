import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@javascript/components/ui/table";

import { Reward } from "@javascript/types";

type RewardsHistoryProps = {
  rewards: Reward[];
};

export function RewardsHistory({ rewards }: RewardsHistoryProps) {
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead className="font-semibold w-[100px]">Name</TableHead>
            <TableHead className="font-semibold">Cost</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rewards.map(reward => (
            <TableRow key={reward.id}>
              <TableCell className="font-medium" data-testId="rewards-history__reward-name">{reward.name}</TableCell>
              <TableCell>{reward.cost}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={1} className="font-semibold">Total points redeemed</TableCell>
            <TableCell className="font-semibold text-right">{rewards.reduce((total, reward) => total + reward.cost, 0)}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  )
}
