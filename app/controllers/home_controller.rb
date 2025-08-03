class HomeController < ApplicationController
  before_action :use_jsx_rendering_defaults

  def show
    @points_balance = current_user.points_balance
    @rewards = Reward.available
  end
end
