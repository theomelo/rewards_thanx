FactoryBot.define do
  factory :user_reward_transaction do
    user
    reward
    amount { reward.cost }
  end
end
