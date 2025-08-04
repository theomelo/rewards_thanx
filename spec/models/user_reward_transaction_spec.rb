require "rails_helper"

describe UserRewardTransaction do
  subject { build(:user_reward_transaction) }

  it_behaves_like "immutable"

  # Ensure the factory is valid
  it { is_expected.to be_valid }

  # Associations
  it { is_expected.to belong_to(:user) }
  it { is_expected.to belong_to(:reward) }
end
