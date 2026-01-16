// Web3 and Contract Variables
let web3;
let contract;
let userAccount;
let timerInterval;

// REPLACE THIS WITH YOUR DEPLOYED CONTRACT ADDRESS
const CONTRACT_ADDRESS = "0x5BF327667c6267927dDB2CA44B8697544d40d43E";

// Contract ABI - Updated for SimpleVotingSystem
const contractABI = [
    {
        "inputs": [
            { "internalType": "string", "name": "_electionName", "type": "string" },
            { "internalType": "string", "name": "_electionDescription", "type": "string" },
            { "internalType": "string[]", "name": "_candidateNames", "type": "string[]" },
            { "internalType": "string[]", "name": "_candidateDescriptions", "type": "string[]" },
            { "internalType": "uint256", "name": "_votingDurationInMinutes", "type": "uint256" }
        ],
        "stateMutability": "nonpayable",
        "type": "constructor"
    },
    {
        "anonymous": false,
        "inputs": [
            { "indexed": true, "internalType": "address", "name": "voter", "type": "address" },
            { "indexed": true, "internalType": "uint256", "name": "candidateId", "type": "uint256" },
            { "indexed": false, "internalType": "uint256", "name": "timestamp", "type": "uint256" }
        ],
        "name": "VoteCast",
        "type": "event"
    },
    {
        "inputs": [],
        "name": "candidateCount",
        "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
        "name": "candidates",
        "outputs": [
            { "internalType": "uint256", "name": "id", "type": "uint256" },
            { "internalType": "string", "name": "name", "type": "string" },
            { "internalType": "string", "name": "description", "type": "string" },
            { "internalType": "uint256", "name": "voteCount", "type": "uint256" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "electionDescription",
        "outputs": [{ "internalType": "string", "name": "", "type": "string" }],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "electionName",
        "outputs": [{ "internalType": "string", "name": "", "type": "string" }],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getAllCandidates",
        "outputs": [
            { "internalType": "uint256[]", "name": "ids", "type": "uint256[]" },
            { "internalType": "string[]", "name": "names", "type": "string[]" },
            { "internalType": "string[]", "name": "descriptions", "type": "string[]" },
            { "internalType": "uint256[]", "name": "voteCounts", "type": "uint256[]" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "uint256", "name": "_candidateId", "type": "uint256" }],
        "name": "getCandidate",
        "outputs": [
            { "internalType": "uint256", "name": "id", "type": "uint256" },
            { "internalType": "string", "name": "name", "type": "string" },
            { "internalType": "string", "name": "description", "type": "string" },
            { "internalType": "uint256", "name": "voteCount", "type": "uint256" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "address", "name": "_voter", "type": "address" }],
        "name": "getVoterDetails",
        "outputs": [
            { "internalType": "bool", "name": "voted", "type": "bool" },
            { "internalType": "uint256", "name": "candidateId", "type": "uint256" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getVotingStatus",
        "outputs": [
            { "internalType": "bool", "name": "isActive", "type": "bool" },
            { "internalType": "uint256", "name": "startTime", "type": "uint256" },
            { "internalType": "uint256", "name": "endTime", "type": "uint256" },
            { "internalType": "uint256", "name": "currentTime", "type": "uint256" },
            { "internalType": "uint256", "name": "timeRemaining", "type": "uint256" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "getWinner",
        "outputs": [
            { "internalType": "uint256", "name": "winnerId", "type": "uint256" },
            { "internalType": "string", "name": "winnerName", "type": "string" },
            { "internalType": "uint256", "name": "winnerVoteCount", "type": "uint256" }
        ],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "address", "name": "", "type": "address" }],
        "name": "hasVoted",
        "outputs": [{ "internalType": "bool", "name": "", "type": "bool" }],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "totalVotes",
        "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "uint256", "name": "_candidateId", "type": "uint256" }],
        "name": "vote",
        "outputs": [],
        "stateMutability": "nonpayable",
        "type": "function"
    },
    {
        "inputs": [{ "internalType": "address", "name": "", "type": "address" }],
        "name": "voterChoice",
        "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "votingActive",
        "outputs": [{ "internalType": "bool", "name": "", "type": "bool" }],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "votingEndTime",
        "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
        "stateMutability": "view",
        "type": "function"
    },
    {
        "inputs": [],
        "name": "votingStartTime",
        "outputs": [{ "internalType": "uint256", "name": "", "type": "uint256" }],
        "stateMutability": "view",
        "type": "function"
    }
];

// Initialize on page load
window.addEventListener('load', async () => {
    // Check if MetaMask is installed
    if (typeof window.ethereum !== 'undefined') {
        console.log('MetaMask is installed!');
    } else {
        showToast('Please install MetaMask to use this application', 'error');
    }

    // Setup event listeners
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    document.getElementById('connectWallet').addEventListener('click', connectWallet);
}

// Connect Wallet
async function connectWallet() {
    try {
        if (typeof window.ethereum === 'undefined') {
            showToast('Please install MetaMask!', 'error');
            return;
        }

        // Request account access
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        userAccount = accounts[0];

        // Initialize Web3
        web3 = new Web3(window.ethereum);

        // Check network
        const chainId = await web3.eth.getChainId();
        if (chainId !== 11155111) { // Sepolia chainId
            showToast('Please switch to Sepolia testnet!', 'error');
            try {
                await window.ethereum.request({
                    method: 'wallet_switchEthereumChain',
                    params: [{ chainId: '0xaa36a7' }], // Sepolia chainId in hex
                });
            } catch (switchError) {
                showToast('Failed to switch network. Please switch to Sepolia manually.', 'error');
                return;
            }
        }

        // Update UI
        updateNetworkStatus(true);
        showToast('Wallet connected successfully!', 'success');

        // Check if contract address is set
        if (CONTRACT_ADDRESS === "YOUR_CONTRACT_ADDRESS_HERE") {
            showToast('Please set CONTRACT_ADDRESS in app.js', 'error');
            return;
        }

        // Load contract automatically
        await loadContract();

        // Listen for account changes
        window.ethereum.on('accountsChanged', handleAccountsChanged);
        window.ethereum.on('chainChanged', () => window.location.reload());

    } catch (error) {
        console.error('Error connecting wallet:', error);
        showToast('Failed to connect wallet', 'error');
    }
}

// Handle account changes
function handleAccountsChanged(accounts) {
    if (accounts.length === 0) {
        showToast('Please connect to MetaMask', 'error');
        location.reload();
    } else if (accounts[0] !== userAccount) {
        userAccount = accounts[0];
        location.reload();
    }
}

// Load Contract
async function loadContract() {
    if (!web3.utils.isAddress(CONTRACT_ADDRESS)) {
        showToast('Invalid Contract Address in app.js', 'error');
        return;
    }

    try {
        contract = new web3.eth.Contract(contractABI, CONTRACT_ADDRESS);

        // Reset display
        document.getElementById('votingDashboard').style.display = 'block'; // Ensure dashboard is visible
        document.getElementById('welcomeSection').style.display = 'none';

        // Load all data
        await loadElectionData();

    } catch (error) {
        console.error('Error loading contract:', error);
        showToast('Failed to load contract.', 'error');
    }
}

// Load Election Data
async function loadElectionData() {
    try {
        // Get election info
        const electionName = await contract.methods.electionName().call();
        const electionDescription = await contract.methods.electionDescription().call();
        const totalVotes = await contract.methods.totalVotes().call();
        const candidateCount = await contract.methods.candidateCount().call();

        // Update UI
        document.getElementById('electionName').textContent = electionName;
        document.getElementById('electionDescription').textContent = electionDescription;
        document.getElementById('totalVotes').textContent = totalVotes;
        document.getElementById('candidateCount').textContent = candidateCount;

        // Load voting status
        await loadVotingStatus();

        // Load candidates
        await loadCandidates();

        // Check if user has voted
        await checkUserVoteStatus();

    } catch (error) {
        console.error('Error loading election data:', error);
        showToast('Error loading election data. Check contract address.', 'error');
    }
}

// Load Voting Status
async function loadVotingStatus() {
    try {
        const status = await contract.methods.getVotingStatus().call();
        const isActive = status.isActive;
        const timeRemaining = parseInt(status.timeRemaining);

        // Update status display
        const statusElement = document.getElementById('votingStatus');

        // Also check if winner should be shown (if expired)
        if (!isActive && timeRemaining === 0) {
            statusElement.textContent = 'Ended';
            statusElement.style.color = '#fa709a'; // danger color
            document.getElementById('votingTimer').style.display = 'none';
            if (timerInterval) clearInterval(timerInterval);

            // Show winner automatically if ended
            await showWinner();
            return;
        }

        if (isActive) {
            statusElement.textContent = 'Active';
            statusElement.style.color = '#00f2fe';

            // Show and update timer
            document.getElementById('votingTimer').style.display = 'block';
            startTimer(timeRemaining);
        } else {
            // Should not really happen with the new logic unless future date
            statusElement.textContent = 'Not Started';
            statusElement.style.color = '#718096';
        }

    } catch (error) {
        console.error('Error loading voting status:', error);
    }
}

// Start Timer
function startTimer(seconds) {
    if (timerInterval) clearInterval(timerInterval);

    const updateTimer = () => {
        if (seconds <= 0) {
            clearInterval(timerInterval);
            loadVotingStatus(); // Reload to show Ended state
            return;
        }

        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;

        document.getElementById('hoursLeft').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutesLeft').textContent = String(minutes).padStart(2, '0');
        document.getElementById('secondsLeft').textContent = String(secs).padStart(2, '0');

        seconds--;
    };

    updateTimer();
    timerInterval = setInterval(updateTimer, 1000);
}

// Load Candidates
async function loadCandidates() {
    try {
        const candidatesData = await contract.methods.getAllCandidates().call();
        const totalVotes = await contract.methods.totalVotes().call();

        const candidatesList = document.getElementById('candidatesList');
        candidatesList.innerHTML = '';

        if (candidatesData.ids.length === 0) {
            candidatesList.innerHTML = '<p style="color: var(--text-secondary); text-align: center; grid-column: 1/-1;">No candidates found.</p>';
            return;
        }

        for (let i = 0; i < candidatesData.ids.length; i++) {
            const id = candidatesData.ids[i];
            const name = candidatesData.names[i];
            const description = candidatesData.descriptions[i];
            const voteCount = candidatesData.voteCounts[i];

            const percentage = totalVotes > 0 ? (voteCount / totalVotes * 100).toFixed(1) : 0;

            const candidateCard = document.createElement('div');
            candidateCard.className = 'candidate-card';
            candidateCard.innerHTML = `
                <div class="candidate-header">
                    <div class="candidate-info">
                        <h4>${name}</h4>
                        <span class="candidate-id">ID: ${id}</span>
                    </div>
                    <div class="candidate-votes">
                        <span class="vote-count">${voteCount}</span>
                        <span class="vote-label">votes</span>
                    </div>
                </div>
                <p class="candidate-description">${description}</p>
                <div class="vote-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${percentage}%"></div>
                    </div>
                    <span class="progress-text">${percentage}% of total votes</span>
                </div>
                <button class="btn btn-primary btn-large vote-btn" data-candidate-id="${id}">
                    Vote for ${name}
                </button>
            `;

            candidatesList.appendChild(candidateCard);
        }

        // Add vote button listeners
        document.querySelectorAll('.vote-btn').forEach(btn => {
            btn.addEventListener('click', () => vote(btn.dataset.candidateId));
        });

    } catch (error) {
        console.error('Error loading candidates:', error);
        showToast('Error loading candidates', 'error');
    }
}

// Check User Vote Status
async function checkUserVoteStatus() {
    try {
        const voterDetails = await contract.methods.getVoterDetails(userAccount).call();
        const hasVoted = voterDetails.voted;

        if (hasVoted) {
            const candidateId = voterDetails.candidateId;
            const candidate = await contract.methods.getCandidate(candidateId).call();

            document.getElementById('userVoteStatus').style.display = 'block';
            document.getElementById('voteStatusText').textContent = `You voted for: ${candidate.name}`;

            // Disable all vote buttons
            document.querySelectorAll('.vote-btn').forEach(btn => {
                btn.disabled = true;
                btn.textContent = 'Already Voted';
            });
        } else {
            document.getElementById('userVoteStatus').style.display = 'none';
        }

    } catch (error) {
        console.error('Error checking vote status:', error);
    }
}

// Vote for Candidate
async function vote(candidateId) {
    try {
        showLoading(true);

        const tx = await contract.methods.vote(candidateId).send({
            from: userAccount
        });

        showLoading(false);
        showToast('Vote cast successfully!', 'success');

        // Reload data
        await loadElectionData();

    } catch (error) {
        showLoading(false);
        console.error('Error voting:', error);

        if (error.message.includes('already voted')) {
            showToast('You have already voted!', 'error');
        } else if (error.message.includes('active')) {
            showToast('Voting is not active!', 'error');
        } else {
            showToast('Failed to cast vote', 'error');
        }
    }
}

// Show Winner (Automatically called when ended)
async function showWinner() {
    try {
        const winner = await contract.methods.getWinner().call();

        // We'll inject the winner display into the dashboard since admin panel is gone
        let winnerContainer = document.getElementById('winnerContainer');
        if (!winnerContainer) {
            winnerContainer = document.createElement('div');
            winnerContainer.id = 'winnerContainer';
            winnerContainer.className = 'winner-display';
            winnerContainer.style.marginBottom = '2rem';
            winnerContainer.style.textAlign = 'center';

            // Insert after election info
            const dashboard = document.getElementById('votingDashboard');
            // Insert after stats
            const header = document.querySelector('.election-header');
            header.after(winnerContainer);
        }

        winnerContainer.innerHTML = `
            <div style="font-size: 3rem; margin-bottom: 0.5rem;">🏆</div>
            <h3 style="font-size: 2rem; color: var(--accent-green);">Winner: ${winner.winnerName}</h3>
            <p style="color: var(--text-secondary); font-size: 1.25rem;">Total Votes: ${winner.winnerVoteCount}</p>
        `;
        winnerContainer.style.display = 'block';

    } catch (error) {
        console.error('Error getting winner:', error);
    }
}

// Update Network Status
function updateNetworkStatus(connected) {
    const statusElement = document.getElementById('networkStatus');
    const statusText = statusElement.querySelector('.status-text');

    if (connected) {
        statusElement.classList.add('connected');
        statusText.textContent = 'Sepolia Testnet';
    } else {
        statusElement.classList.remove('connected');
        statusText.textContent = 'Not Connected';
    }
}

// Show Toast Notification
function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toastContainer');

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Show/Hide Loading Overlay
function showLoading(show) {
    document.getElementById('loadingOverlay').style.display = show ? 'flex' : 'none';
}
