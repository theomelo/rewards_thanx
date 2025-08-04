# Rewards Thanx

## Overview

This project is a rewards system where users can view available rewards, redeem them using their points, and view their redemption history. It leverages Thoughbot's [SuperGlue](https://thoughtbot.github.io/superglue), TailwindCSS, [ShadCN](https://ui.shadcn.com/) components, ViteJS and Rails.

## Business Logic

### Reward Availability

Rewards are considered "available" when:

1. The reward status is `active`
2. There is inventory available (quantity >= 1 in `rewards_inventories` table)

### Point Balance

User point balances are calculated from the `user_points_transactions` table using a delegated `balance` method.

### Reward Redemption

The redemption process:

1. Creates a `UserRewardTransaction` record. It's supposed to be immutable ([see](../app/models/concerns/immutable.rb) the `Immutable` concern).
2. Links the user to the redeemed reward
3. Updates the user's point balance (handled by `RewardRedemption` service)
4. Shows success/error flash messages on the screen
5. Redirects to the dashboard

## Error Handling

The API uses Rails flash messages for user feedback and HTTP redirects for error states. All validation errors are handled at the model level with appropriate constraints. It is not to say it replaces the need of proper error logging, as I will mention in my [final notes](#final-notes) below.

## Tests Setup

I prioritized creating System tests which should cover both the React and the Rails part. This applicaiton uses Capybara and Cuprite (replacing Selenium), RSpec and Shoulda-Matchers for testing the Rails application. For the React part, it uses Vitest.

## Authentication

Currently, it's serving a User from the seeds file, faking a session-based authentication with `current_user` context.

## Features

### Home Dashboard

<image src="./home.gif" />

**GET** `/`

Returns the main dashboard with user points balance and available rewards.

**Response:**

```json
{
  "userName": "string",
  "userPoints": "number",
  "rewards": [
    {
      "id": "number",
      "cost": "number",
      "status": "available|unavailable",
      "name": "string",
      "description": "string",
      "redeemForm": {
        "url": "/user_rewards_transactions",
        "method": "POST"
      }
    }
  ]
}
```

**Example Response:**

```json
{
  "userName": "John Doe",
  "userPoints": 150,
  "rewards": [
    {
      "id": 1,
      "cost": 50,
      "status": "available",
      "name": "$10 Gift Card",
      "description": "A $10 gift card to popular retailers",
      "redeemForm": {
        "url": "/user_rewards_transactions",
        "method": "POST"
      }
    }
  ]
}
```

----

### Redemption History

<image src="./history.gif" />

**GET** `/user_rewards_transactions`

Returns the user's reward redemption history.

**Response:**

```json
{
  "rewardsHistory": [
    {
      "id": "number",
      "user_id": "number",
      "reward_id": "number",
      "created_at": "datetime",
      "updated_at": "datetime"
    }
  ]
}
```

----

### Reward Redemption

<image src="./reward_redeem.gif" />


**POST** `/user_rewards_transactions`

Redeems a reward for the authenticated user.

**Request Body:**

```json
{
  "reward_id": "number"
}
```

## Data Models

<image src="./erd.png" />

### User

- `id`: Primary key
- `name`: User's full name (required)
- `email`: User's email address (required, unique)
- `points_balance`: Current points balance (calculated from transactions)

### Reward

- `id`: Primary key
- `name`: Reward name (required)
- `description`: Reward description
- `cost`: Points required to redeem (required, >= 1)
- `status`: Enum - `active` or `inactive`

### UserRewardTransaction

- `id`: Primary key
- `user_id`: Foreign key to User
- `reward_id`: Foreign key to Reward
- `created_at`: Timestamp when reward was redeemed
- `updated_at`: Timestamp of last update


## Final Notes

### Back-End Improvements:

- Properly implement User Authentication using Devise.
- Add [Humid](https://github.com/thoughtbot/humid) if we want to provide SSR with SuperGlue.
- Serve static images from a CDN, depending on which Cloud provider it will be hosted in.
- Leverage ActiveStorage to handle Rewards images.

### UI/User Experience Improvements:

- Add search in both "Rewards Catalogue" and "Rewards History".
- Create a login page.
- Add user profile and settings.
- Currently, out of stock rewards are hidden, so if still want to display them, we could add an "out of stock" tag/label in the Card.
