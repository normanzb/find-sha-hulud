# Package Checker Script

This AI generated script checks for possible [sha hulud signs](https://socket.dev/blog/shai-hulud-strikes-again-v2) in your npm/pnpm/bun:

1. `bun_environment.js` files in `node_modules` and its subdirectories
2. Whether any packages from a specified list (with specific versions) are used in the current project

## Installation

`cd` into the repo folder

```bash
npm install -g ./
# or
pnpm install -g ./
# or
bun install -g ./
```

## Usage

1. Install this package globally
2. run `find-shahulud` within your repo

## What it does

1. **Checks for bun_environment.js**: Searches recursively through `node_modules` for any `bun_environment.js` files
2. **Checks package dependencies**: Uses `pnpm why`, `npm ls`, and `bun pm why` to check if any packages from the list are installed in your project
3. **Version-specific checking**: Only checks for the exact versions specified in the package list

## Output

The script will:

- Report any `bun_environment.js` files found
- List all packages from the list that are found in your dependencies
- Show which package manager detected each package
- Provide a summary at the end
