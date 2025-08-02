require "rails_helper"

describe "Dashboard" do
  it "sees User's points balance" do
    visit "/"
    expect(page).to have_text("Points Balance")
  end
end
