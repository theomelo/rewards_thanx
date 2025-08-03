import React from "react";
import { useContent } from "@thoughtbot/superglue";
import { Reward } from "@javascript/types/reward";

import {
  Layout,
  PointsBalance,
  RewardsCatalogue
} from "@javascript/components";

type HomeShowProps = {
  userPoints: number,
  rewards: Reward[]
}

export default function HomeShow() {
  const { userPoints, rewards } = useContent<HomeShowProps>();

  return (
    <Layout>
      <PointsBalance userPoints={userPoints} />
      <RewardsCatalogue userPoints={userPoints} rewards={rewards} />
    </Layout>
  )
}
