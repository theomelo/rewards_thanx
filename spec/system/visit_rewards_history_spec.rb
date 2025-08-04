require "rails_helper"

describe "A User checks their rewards history" do
  let!(:user) { create(:user) }
  let(:visit_rewards_history_tab) do
    visit "/"
    page.find("[data-testId=navigation-menu__history]").click
  end

  it "through their Dashboard/Homepage" do
    visit_rewards_history_tab
    expect(page).to have_text("Rewards History")
  end

  describe "before redeeming a reward" do
    it "sees a message saying that no rewards were redeemed yet" do
      visit_rewards_history_tab
      expect(page).to have_text("No Rewards History Yet")
    end
  end

  describe "after redeeming a reward" do
    it "finds it in the table on the page" do
      reward_transaction = create(:user_reward_transaction, user: user)
      visit_rewards_history_tab
      expect(page.find("[data-testId='rewards-history__reward-name']")).to have_text(reward_transaction.reward.name)
    end
  end
end
