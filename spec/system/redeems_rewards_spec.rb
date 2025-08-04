require "rails_helper"

describe "A User redeeming a reward" do
  let!(:user) { create(:user) }
  let(:reward) { create(:reward, cost: 10) }

  before do
    create(:rewards_inventory, reward:)
    create(:user_points_transaction, transaction_type: :credit, points: 100, user:)
    visit "/"
  end

  it "updates their points balance" do
    expect(page).to have_selector("[data-testid=points-balance]", text: 100)

    within "[data-testid='reward-card']" do
      click_on "Redeem"
    end

    click_on "Confirm"

    expect(page).to have_selector("[data-testid=points-balance]", text: 90)
  end

  it "updates their rewards history page" do
    within "[data-testid='reward-card']" do
      click_on "Redeem"
    end

    click_on "Confirm"

    click_on "History"

    expect(page).to have_text(reward.name)
  end
end
