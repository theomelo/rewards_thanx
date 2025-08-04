import React from "react";
import { useContent } from "@thoughtbot/superglue";
import { Reward } from "@javascript/types/reward";

import {
  MainLayout,
  PointsBalance,
  RewardsCatalogue,
} from "@javascript/components";

type HomeIndexProps = {
  userPoints: number
  userName: string
  rewards: Reward[]
}

export default function HomeIndex() {
  const { userPoints, userName, rewards } = useContent<HomeIndexProps>();

  return (
    <MainLayout>
      <h2>Hello {userName}!</h2>

      <PointsBalance userPoints={userPoints} />
      <RewardsCatalogue userPoints={userPoints} rewards={rewards} />
    </MainLayout>
  )
}
