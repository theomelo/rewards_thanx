shared_examples "immutable" do
  it "does not change an existing object" do
    object = create(described_class.to_s.underscore.to_sym)
    attribute = described_class.content_columns.first

    if attribute.type.eql?(:integer)
      object[attribute.name.to_sym] = Faker::Number.non_zero_digit
    else
      object[attribute.to_sym] = Faker::Hipster.words.first
    end

    expect { object.save }.to raise_error(ActiveRecord::ReadOnlyRecord)
  end
end
