import React from "react";
import { useContent } from "@thoughtbot/superglue";
import {
  PointsBalance,
  Layout
} from "@javascript/components";

type HomeShowProps = {
  userPoints: number
}

export default function HomeShow() {
  const { userPoints } = useContent<HomeShowProps>();

  return (
    <Layout>
      <PointsBalance userPoints={userPoints} />
    </Layout>
  )
}
