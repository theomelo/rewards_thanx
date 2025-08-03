require "rails_helper"

describe RewardsInventory do
  subject { build(:rewards_inventory) }

  # Ensure the factory is valid
  it { is_expected.to be_valid }

  # Associations
  it { is_expected.to belong_to(:reward) }

  # Validations
  it { is_expected.to validate_presence_of(:quantity) }
  it { is_expected.to validate_numericality_of(:quantity).is_greater_than_or_equal_to(0).only_integer }
end
