require "rails_helper"

describe Reward do
  subject { build(:reward) }

  # Associations
  it { is_expected.to have_many(:rewards_inventories).dependent(:destroy) }

  # Ensure the factory is valid
  it { is_expected.to be_valid }

  # Validations
  it { is_expected.to validate_presence_of(:name) }
  it { is_expected.to validate_presence_of(:cost) }
  it { is_expected.to validate_numericality_of(:cost).is_greater_than_or_equal_to(1).only_integer }
  it { is_expected.to define_enum_for(:status).with_values([ :active, :inactive ]) }

  # Scopes
  describe '.available' do
    it 'returns rewards with inventory quantity >= 1' do
      inventory = create_list(:rewards_inventory, 2)
      empty_inventory = create(:rewards_inventory, quantity: 0)

      expect(Reward.available.ids).to include(*inventory.map(&:reward).map(&:id))
      expect(Reward.available.ids).not_to include(empty_inventory.reward.id)
    end
  end
end
