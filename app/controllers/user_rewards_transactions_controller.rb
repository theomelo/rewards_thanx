class UserRewardsTransactionsController < ApplicationController
  def index
    @rewards_transactions = current_user.redeemed_rewards
  end

  def create
    if RewardRedemption.create(user_id: current_user.id, reward_id: reward_params)
      flash[:success] = "Reward successfully redeemed!"
    else
      flash[:error] = "We couldn't process your reward, please try again!"
    end

    redirect_to root_url
  end

  private

  def reward_params
    params.require(:reward_id)
  end
end
