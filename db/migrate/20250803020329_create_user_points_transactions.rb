class CreateUserPointsTransactions < ActiveRecord::Migration[8.0]
  def change
    create_table :user_points_transactions do |t|
      t.references :user, null: false, foreign_key: true
      t.integer :points, null: false
      t.integer :transaction_type, null: false, default: 0 # "credit" | "debit"

      t.datetime "created_at"
    end
  end
end
