require "rails_helper"

describe "Home" do
  it "sees Hello world" do
    visit "/home"

    expect(page).to have_text("Hello world")
  end
end
