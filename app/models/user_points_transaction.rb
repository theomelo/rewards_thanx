class UserPointsTransaction < ApplicationRecord
  include Immutable
  
  belongs_to :user

  enum :transaction_type, [ :credit, :debit ]

  validates :points, :transaction_type, presence: true
  validates_numericality_of :points, greater_than_or_equal_to: 1, only_integer: true

  scope :balance, -> {
    select("SUM(CASE WHEN transaction_type = 0 THEN points ELSE -points END) as balance")
      .first
      .balance || 0
  }
end
