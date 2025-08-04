class RewardRedemption 
  def self.create(user_id:, reward_id:)
    user = User.find(user_id)
    reward = Reward.find(reward_id)
    new_reward = false
    new_point_transaction = false

    ActiveRecord::Base.transaction do
      new_reward = UserRewardTransaction.create!(reward: reward, user: user, amount: reward.cost)
      new_point_transaction = UserPointsTransaction.create!(user: user, transaction_type: :debit, points: reward.cost)
    end

    new_reward && new_point_transaction
  end
end
