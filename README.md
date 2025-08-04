# Rewards Thanks

## Development Setup

### Prerequisites
- Docker App
- VS Code with [DevContainers](https://code.visualstudio.com/docs/devcontainers/tutorial) extension or the [CLI](https://code.visualstudio.com/docs/devcontainers/devcontainer-cli).

### Getting Started (VS Code with DevContainer extension)
1. Clone this repository
2. Open it in VS Code
3. When prompted, click "Reopen in Container" or use Command Palette `> Remote-Containers: Reopen in Container`

### Getting Started (DevContainer CLI)
1. Clone this repository
2. `cd` into the repository and run:
```shell
devcontainer up --workspace-folder . --dotfiles-repository={your_dotfiles_url}
```
3. Once complete, you can SSH into the container using:
```shell
devcontainer exec --workspace-folder . /bin/bash
```
_Obs: I recommend setting up these commands as an `alias` or a custom command_

### Port Forwarding
- **3000**: Rails application
- **3036**: Vite development server

## Development Commands

### Ruby/Rails Commands
```bash
# Run RSpec tests
bundle exec rspec

# Auto-fix RuboCop 
bundle exec rubocop -A

# Run security analysis
bundle exec brakeman
```

### JavaScript/TypeScript Commands
```bash
# Run Vitest tests
yarn run vitest

# Auto-fix ESLint 
yarn eslint . --fix
```

### Development Server
```bash
# Start both Rails server and Vite dev server
bin/dev
```

## API Documentation

See [API Documentation](./docs/api.md) for detailed endpoint information.

## Main Structure

```
.
├── app/
│   ├── frontend/              # SuperGlue's main folder
│   │   ├── components/        # Components
│   │   ├── spec/              # Vitest
│   │   └── types/             # Type definitions
│   ├── controllers/           
│   ├── services/
...
├── docs/                      # Documention about this project                 
├── specs/                     # RSpec                 
.
```

## Testing

```bash
# Rails (Unit + System) tests
bundle exec rspec

# React tests  
yarn vitest run
```
