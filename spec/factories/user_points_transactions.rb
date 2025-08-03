FactoryBot.define do
  factory :user_points_transaction do
    user
    points { rand(10..100) }
    transaction_type { [ :credit, :debit ].sample }
  end
end
