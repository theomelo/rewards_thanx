class User < ApplicationRecord
  validates :name, presence: true
  validates :email, presence: true, uniqueness: { case_sensitive: true }, format: { with: URI::MailTo::EMAIL_REGEXP } # Not a perfect regex, but good enough for most cases

  has_many :user_points_transactions, dependent: :destroy

  delegate :balance, to: :user_points_transactions, prefix: :points
end
