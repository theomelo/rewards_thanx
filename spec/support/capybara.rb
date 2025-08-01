require "capybara/cuprite"

Capybara.register_driver(:cuprite_clone) do |app|
  Capybara::Cuprite::Driver.new(
    app,
    window_size: [ 1200, 800 ],
    url: ENV.fetch("CHROME_URL", nil),
    browser_options: { "no-sandbox": nil },
    flatten: false # See https://github.com/rubycdp/ferrum/pull/434
  )
end

Capybara.default_driver = Capybara.javascript_driver = :cuprite

Capybara.server_host = "0.0.0.0"             # Allow external connections
Capybara.server_port = 3000                  # Use consistent port
Capybara.app_host = "http://app:3000"        # URL for Chrome to access Rails
