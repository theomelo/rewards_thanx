class CreateUserRewardTransactions < ActiveRecord::Migration[8.0]
  def change
    create_table :user_reward_transactions do |t|
      t.references :user, null: false, foreign_key: true
      t.references :reward, null: false, foreign_key: true
      t.integer :amount, null: false

      t.timestamps
    end
  end
end
