class User < ApplicationRecord
  validates :name, presence: true
  validates :email, presence: true, uniqueness: { case_sensitive: true }, format: { with: URI::MailTo::EMAIL_REGEXP } # Not a perfect regex, but good enough for most cases

  has_many :user_points_transactions, dependent: :destroy
  has_many :user_reward_transactions, dependent: :destroy
  has_many :rewards, through: :user_reward_transactions

  delegate :balance, to: :user_points_transactions, prefix: :points

  alias_method :redeemed_rewards, :rewards
end
