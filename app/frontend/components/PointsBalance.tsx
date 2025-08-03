import React from "react";
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription
} from "@javascript/components/ui/card";

type PointsBalanceProps = {
    userPoints: number
}

export function PointsBalance({ userPoints }: PointsBalanceProps) {
    return (
        <>
            <Card>
                <CardHeader>
                    <CardDescription>Points Balance</CardDescription>
                    <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl" data-testid="points-balance">
                        {userPoints}
                    </CardTitle>
                </CardHeader>
            </Card>
        </>
    )
}
