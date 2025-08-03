import React from "react";
import { Reward } from "@javascript/types";
import { RewardCard } from "@javascript/components";

type RewardCardsProps = {
    rewards: Reward[]
    userPoints: number
}

export function RewardsCatalogue({ rewards, userPoints }: RewardCardsProps) {
    return (
        <div className="grid gap-2 py-4 md:gap-3 md:py-6 m-auto">
            <h2 className="scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0">
                Available Rewards
            </h2>
            <div className="flex flex-wrap lg:justify-items-start items-center lg:grid-col-4 mx-2">
                {rewards.map((reward: Reward) => (
                    <RewardCard key={reward.id} reward={reward} userPoints={userPoints} />
                ))}
            </div>
        </div>
    )
}
