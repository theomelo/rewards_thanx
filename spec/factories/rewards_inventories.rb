FactoryBot.define do
  factory :rewards_inventory do
    reward
    quantity { rand(1..30) }
  end
end
