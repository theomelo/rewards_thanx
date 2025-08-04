import React from "react";
import { useContent } from "@thoughtbot/superglue";
import {
  EmptyRewardsHistory,
  RewardsHistory,
  MainLayout
} from "@javascript/components";
import { Reward } from "@javascript/types";

type UserRewardsHistoryIndexProps = {
  rewardsHistory: Reward[]
}

export default function UserRewardsHistoryIndex() {
  const { rewardsHistory } = useContent<UserRewardsHistoryIndexProps>();

  return (
    <MainLayout>
      <h2 className="text-3xl font-semibold tracking-tight">
        Rewards History
      </h2>
      <p className="text-muted-foreground border-b">
        View your past reward redemptions and activity
      </p>
      {rewardsHistory && rewardsHistory.length > 0 ?
        (<RewardsHistory rewards={rewardsHistory} />) :
        (<EmptyRewardsHistory />)
      }
    </MainLayout>
  );
}
