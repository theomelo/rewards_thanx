require "rails_helper"

describe "When a User visits the dashboard" do
  let!(:user) { create(:user) }

  it "sees their points balance" do
    user_points_transaction = create(:user_points_transaction, transaction_type: :credit, user: user)

    visit "/"

    expect(page).to have_selector("[data-testid=points-balance]", text: user_points_transaction.points)
  end

  it "sees 'Available Rewards' for redemption" do
    inventory = create(:rewards_inventory)

    visit "/"

    expect(page).to have_selector("[data-testid=reward-card]", text: inventory.reward.name)
  end
end
