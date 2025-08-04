# Clear existing data
User.destroy_all
Reward.destroy_all

# Create Users
created_users = User.create!([
  { name: "Alice Smith", email: "alice@example.com" },
  { name: "Bob Johnson", email: "bob@example.com" }
])

created_users.each do |user|
  user.user_points_transactions.create!([
    { points: 150, transaction_type: :credit },
    { points: 20, transaction_type: :debit }
  ])
end

# Create some Rewards
created_rewards = Reward.create!([
 {
    name: "Coffee Voucher",
    description: "Free coffee",
    cost: 25,
  },
  {
    name: "Gift Card $10",
    description: "$10 gift card",
    cost: 75,
  },
  {
    name: "Gym Membership",
    description: "One month gym membership",
    cost: 200,
  },
  {
    name: "Concert Ticket",
    description: "Concert ticket",
    cost: 100,
  },
  {
    name: "Tech Gadget",
    description: "Wireless earbuds",
    cost: 175,
  },
  {
    name: "Game Voucher",
    description: "Game voucher",
    cost: 400,
  }
])

# Add inventory
created_rewards.map do |reward|
  RewardsInventory.create!(
    reward: reward,
    quantity: rand(1..10) # Random quantity between 1 and 10
  )
end

# Add reward transactions
created_users.map do |user|
  reward = Reward.available.sample
  UserRewardTransaction.create!(
    user: user,
    reward: reward,
    amount: reward.cost
  )
end
