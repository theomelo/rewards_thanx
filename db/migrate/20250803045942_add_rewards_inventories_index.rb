class AddRewardsInventoriesIndex < ActiveRecord::Migration[8.0]
  def change
    add_index :rewards_inventories, [:reward_id, :quantity]
  end
end
