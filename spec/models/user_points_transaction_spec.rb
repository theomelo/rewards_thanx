require "rails_helper"

describe UserPointsTransaction do
  # Associations
  it { is_expected.to belong_to(:user) }

  # Validations
  it { is_expected.to validate_presence_of(:points) }
  it { is_expected.to validate_presence_of(:transaction_type) }
  it { is_expected.to validate_numericality_of(:points).is_greater_than_or_equal_to(1).only_integer }
  it { is_expected.to define_enum_for(:transaction_type).with_values([ :credit, :debit ]) }

  describe "Ensuring immutability" do
    it "raises error when updating" do
      transaction = create(:user_points_transaction)
      expect { transaction.update(points: 200) }.to raise_error(ActiveRecord::ReadOnlyRecord)
    end
  end

  describe ".balance" do
    it "calculates the balance correctly" do
      user = create(:user)
      create(:user_points_transaction, user: user, points: 100, transaction_type: :credit)
      create(:user_points_transaction, user: user, points: 50, transaction_type: :debit)

      expect(UserPointsTransaction.balance).to eq(50)
    end

    it "should return zero when no transactions exist" do
      expect(UserPointsTransaction.balance).to eq(0)
    end
  end
end
