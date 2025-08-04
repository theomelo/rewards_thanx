require "active_support/concern"

# For objects that shouldn't be changed, like Transactions
module Immutable
  extend ActiveSupport::Concern

  included do
    before_update :prevent_update
  end

  private

  def prevent_update
    raise ActiveRecord::ReadOnlyRecord
  end
end
