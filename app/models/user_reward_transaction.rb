class UserRewardTransaction < ApplicationRecord
  include Immutable

  belongs_to :user
  belongs_to :reward
end
