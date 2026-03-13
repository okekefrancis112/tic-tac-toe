# Tic-Tac-Toe on Stacks

A full-stack on-chain Tic-Tac-Toe game built with Clarity smart contracts on the Stacks blockchain, with a frontend UI.

## Overview

A decentralized two-player Tic-Tac-Toe game where moves and game state are stored on-chain. Players can create games with STX bets, join existing games, and the winner claims the pot.

## Features

- **On-chain Game Logic** — All game state stored in Clarity smart contract
- **STX Betting** — Players wager STX when creating/joining games
- **Move Validation** — Contract validates all moves (range, turn order, empty cells)
- **Winner Detection** — Automatic win condition checking
- **Frontend UI** — Web interface for playing
- **Testnet Deployment** — Deploy to Stacks testnet

## Smart Contract Functions

| Function | Description |
|----------|-------------|
| `create-game` | Create a new game with a bet and first move |
| `join-game` | Join an existing game by matching the bet |
| `make-move` | Play a move on your turn |

## Tech Stack

### Smart Contract
- **Clarity** — Stacks smart contract language
- **Clarinet** — Development and testing

### Frontend
- **Next.js** — React framework
- **TypeScript**

## Getting Started

### Smart Contract

```bash
npm install
clarinet test
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Project Structure

```
├── contracts/
│   └── tic-tac-toe.clar       # Game smart contract
├── tests/                     # Contract tests
├── frontend/
│   └── app/                   # Next.js frontend
├── deployments/               # Deploy configs
├── Clarinet.toml
└── vitest.config.js
```

## License

MIT
