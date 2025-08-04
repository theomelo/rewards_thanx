require "rails_helper"

describe UserPointsTransaction do
  subject { build(:user_points_transaction) }

  it_behaves_like "immutable"

  # Ensure the factory is valid
  it { is_expected.to be_valid }

  # Associations
  it { is_expected.to belong_to(:user) }

  # Validations
  it { is_expected.to validate_presence_of(:points) }
  it { is_expected.to validate_presence_of(:transaction_type) }
  it { is_expected.to validate_numericality_of(:points).is_greater_than_or_equal_to(1).only_integer }
  it { is_expected.to define_enum_for(:transaction_type).with_values([ :credit, :debit ]) }

  describe ".balance" do
    let(:user) { create(:user) }

    it "returns the total when transactions exist" do
      create(:user_points_transaction, user: user, points: 100, transaction_type: :credit)
      create(:user_points_transaction, user: user, points: 50, transaction_type: :debit)

      expect(user.user_points_transactions.balance).to eq(50)
    end

    it "return zero when no transactions exist" do
      expect(user.user_points_transactions.balance).to eq(0)
    end
  end
end
