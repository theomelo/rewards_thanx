class Reward < ApplicationRecord
  has_many :rewards_inventories, dependent: :destroy
  
  enum :status, [ :active, :inactive ]

  validates :name, :cost, presence: true
  validates_numericality_of :cost, greater_than_or_equal_to: 1, only_integer: true

  scope :active, -> { where(status: :active) }
  scope :available, -> { where("EXISTS (SELECT 1 FROM rewards_inventories WHERE rewards_inventories.reward_id = rewards.id AND quantity >= 1)") }
end
