class UserRewardsTransactionController < ApplicationController
  def index
    @rewards_transactions = current_user.redeemed_rewards
  end
end
