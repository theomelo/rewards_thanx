import React from "react";
import { describe, expect, it, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { PointsBalance } from "@javascript/components/PointsBalance";

describe("PointsBalance", () => {
    beforeEach(() => {
        render(<PointsBalance userPoints={100} />);
    });

    it("correctly renders PointsBalance component", () => {
        const pointsBalanceElement = screen.getByText(/Points Balance/i);
        expect(pointsBalanceElement).toBeInTheDocument();
    });

    it("correctly renders user's points", () => {
        const pointsValueElement = screen.getByText("100");
        expect(pointsValueElement).toBeInTheDocument();
    });
});
