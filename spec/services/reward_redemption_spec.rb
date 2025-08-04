require "rails_helper"

describe RewardRedemption do
  it "Creates a new UserRewardTransaction record" do
    user_id = create(:user).id
    reward_id = create(:reward).id

    expect {
      described_class.create(user_id:, reward_id:)
    }.to change(UserRewardTransaction, :count).by(1)
  end

  it "Creates a new UserPointsTransaction record" do
    user_id = create(:user).id
    reward_id = create(:reward).id

    expect {
      described_class.create(user_id:, reward_id:)
    }.to change(UserPointsTransaction, :count).by(1)
  end
end
