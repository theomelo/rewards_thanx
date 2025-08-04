class ApplicationController < ActionController::Base
  helper_method :current_user

  # Enables Superglue rendering defaults for sensible view directories.
  #
  # without `use_jsx_rendering_defaults`:
  #
  # ```
  # app/views/posts/
  #  - index.jsx
  #  - index.json.props
  #  - index.html.erb
  # ```
  #
  # with `use_jsx_rendering_defaults`:
  #
  # ```
  # app/views/posts/
  #   - index.jsx
  #   - index.json.props
  # ```
  #
  # before_action :use_jsx_rendering_defaults
  #
  #
  # The html template used when `use_jsx_rendering_defaults` is enabled.
  # Defaults to "application/superglue".
  #
  # superglue_template "application/superglue"

  # Only allow modern browsers supporting webp images, web push, badges, import maps, CSS nesting, and CSS :has.
  allow_browser versions: :modern

  # (1) This would typically be replaced with real user authentication logic
  def current_user
    return @current_user if defined?(@current_user) 
    @current_user = session[:user_id] ? User.find(session[:user_id]) : set_user_session
  end
  # (2) This would typically be replaced with real user authentication logic
  def set_user_session
    user = User.all.sample
    session[:user_id] = user.id
    user
  end
end
