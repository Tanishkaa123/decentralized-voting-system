# Decentralized Voting System (Simplified)

## 📋 Overview

A streamlined blockchain voting system where candidates are predefined at deployment. Users simply connect their wallet and vote. No admin panel, no complex management - just deploy and vote.

## 🚀 Deployment Instructions

### 1. Deploy Smart Contract

1. **Open Remix IDE**: [https://remix.ethereum.org](https://remix.ethereum.org)
2. **Create File**: `VotingSystem.sol` with the provided code
3. **Compile**: Use Solidity compiler 0.8.0+
4. **Deploy**:
   - Environment: Injected Provider - MetaMask (Sepolia)
   - **Expand the Deploy tab** to see inputs
   - Enter parameters (Array format is important!):
     - `_electionName`: `"My Election"`
     - `_electionDescription`: `"Description here"`
     - `_candidateNames`: `["Candidate A", "Candidate B", "Candidate C"]`
     - `_candidateDescriptions`: `["Desc A", "Desc B", "Desc C"]`
     - `_votingDurationInMinutes`: `1440` (for 24 hours)

> **Note:** Arrays must be in `["Value1", "Value2"]` format.

### 2. Connect Frontend

1. Copy your **Deployed Contract Address**
2. Open `app.js` file
3. Paste the address into the `CONTRACT_ADDRESS` constant at the top
4. Save the file

### 3. Run Application

- Open `index.html` in your browser
- Connect MetaMask (Sepolia Testnet)
- Vote for your preferred candidate!

## 📖 Features

- **Predefined Candidates**: Immutable candidate list set at creation
- **One Person, One Vote**: Strict double-voting prevention
- **Automatic Timer**: Voting ends automatically after duration
- **Instant Results**: Real-time vote counts and visualization
- **Transparent**: All data lives on the blockchain

## 🔧 Troubleshooting

- **"Invalid Contract Address"**: Make sure you updated `app.js`
- **"Connection Failed"**: Ensure you are on Sepolia network
- **"Voting Not Active"**: Check if the voting duration has passed

## 📝 Contract Source

See `VotingSystem.sol` for the simplified smart contract code.
