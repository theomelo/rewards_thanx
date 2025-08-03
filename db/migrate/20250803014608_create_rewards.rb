class CreateRewards < ActiveRecord::Migration[8.0]
  def change
    create_table :rewards do |t|
      t.string :name, null: false
      t.text :description
      t.integer :cost, null: false # Cost in points
      t.integer :status, default: 0 # "active" | "inactive"

      t.timestamps
    end
  end
end
