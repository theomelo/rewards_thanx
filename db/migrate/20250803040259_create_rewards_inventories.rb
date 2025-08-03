class CreateRewardsInventories < ActiveRecord::Migration[8.0]
  def change
    create_table :rewards_inventories do |t|
      t.integer :quantity, null: false, default: 0
      t.references :reward, null: false, foreign_key: true

      t.timestamps
    end
  end
end
