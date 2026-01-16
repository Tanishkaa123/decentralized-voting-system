# 🚀 Quick Start Guide

## Step 1: Deploy on Remix (IMPORTANT)

Since candidates are now predefined, you must add them during deployment:

1. Go to **[Remix IDE](https://remix.ethereum.org)**
2. Create new file: `VotingSystem.sol`
3. Paste the code from `VotingSystem.sol`
4. Compile the contract
5. Under **Deploy**, fill in the parameters carefully:
   - `_electionName`: `"2024 General Election"`
   - `_electionDescription`: `"Vote for your preferred candidate"`
   - `_candidateNames`: `["Candidate 1", "Candidate 2", "Candidate 3", "Candidate 4"]`
   - `_candidateDescriptions`: `["Visionary Leader", "Community Advocate", "Economic Reformer", "Education Champion"]`
   - `_votingDurationInMinutes`: `60`
6. Click **Transact** / **Deploy**
7. **Copy the Contract Address**

## Step 2: Configure App

1. Open `app.js` in your text editor
2. Find line 7: 
   ```javascript
   const CONTRACT_ADDRESS = "YOUR_CONTRACT_ADDRESS_HERE";
   ```
3. Paste your contract address there:
   ```javascript
   const CONTRACT_ADDRESS = "0x123...";
   ```
4. Save the file

## Step 3: Vote

1. Open `index.html`
2. Connect Wallet
3. Vote! 🗳️
