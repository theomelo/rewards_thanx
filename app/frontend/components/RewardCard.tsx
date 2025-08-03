import React from "react";
import { Reward } from "@javascript/types";
import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
    CardDescription
} from "@javascript/components/ui/card";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@javascript/components/ui/alert-dialog";

type RewardCardProps = {
    reward: Reward
    userPoints: number
}

export function RewardCard({ reward, userPoints }: RewardCardProps) {
    const canRedeem = userPoints >= reward.cost;

    const handleRedeem = () => {
        // Logic to handle the redeem action
        console.log(`Redeeming ${reward.name} for ${reward.cost} points`);
        // Trigger form submit here
    }

    return (
        <Card className="max-w-[360px] min-w-[360px] max-h-[330px] m-2" data-testid="reward-card">
            <CardHeader>
                <div className={`bg-[url(/vite-dev/images/${reward.imageUrl})] bg-cover bg-center bg-no-repeat h-48 w-full`} />
                <CardTitle>{reward.name}</CardTitle>
                <CardDescription>{reward.description}</CardDescription>
                <CardContent className="px-0 grid grid-cols-2">
                    <div className="font-bold self-center">{reward.cost.toLocaleString()} points</div>
                    <AlertDialog>
                        <AlertDialogTrigger

                            disabled={!canRedeem}
                            className={`px-4 py-2 rounded-md text-sm font-medium ${canRedeem ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-gray-200 text-gray-500 cursor-not-allowed"}`}
                        >
                            {canRedeem ? "Redeem" : "Not enough points"}
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Are you sure you want to redeem {reward.name} for {reward.cost} points?
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleRedeem}>Continue</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </CardContent>
            </CardHeader>
        </Card>
    )
}
