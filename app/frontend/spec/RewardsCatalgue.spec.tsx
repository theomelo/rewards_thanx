import React from "react";
import { describe, expect, it, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { RewardsCatalogue } from "@javascript/components/RewardsCatalogue";
import { Reward } from "@javascript/types";

describe("RewardsCatalogue", () => {
    const mockRewards: Reward[] = [
        {
            id: 1,
            name: "Reward 1",
            description: "Description 1",
            cost: 50,
            status: "available",
            imageUrl: "",
            redeemForm: {} as any // eslint-disable-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-explicit-any
        },
    ];

    beforeEach(() => {
        render(<RewardsCatalogue rewards={mockRewards} userPoints={150} />);
    });

    it("renders correctly", () => {
        const titleElement = screen.getByText(/Available Rewards/i);
        expect(titleElement).toBeInTheDocument();
    });

    it("renders RewardCards correctly", () => {
        const rewardCards = screen.getAllByTestId("reward-card");
        expect(rewardCards.length).toBe(mockRewards.length);
    });
});
