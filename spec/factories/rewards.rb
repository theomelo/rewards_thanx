FactoryBot.define do
  factory :reward do
    name { Faker::Lorem.word.capitalize }
    description { Faker::Lorem.sentence }
    cost { rand(10..500) }
    status { [ :active, :inactive ].sample }
  end
end
