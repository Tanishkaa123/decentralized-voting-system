// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title SimpleVotingSystem
 * @dev A simple voting system with predefined candidates at deployment
 */
contract SimpleVotingSystem {
    
    // Struct to represent a candidate
    struct Candidate {
        uint256 id;
        string name;
        string description;
        uint256 voteCount;
    }
    
    // State variables
    string public electionName;
    string public electionDescription;
    
    uint256 public candidateCount;
    uint256 public totalVotes;
    
    bool public votingActive;
    uint256 public votingStartTime;
    uint256 public votingEndTime;
    
    // Mappings
    mapping(uint256 => Candidate) public candidates;
    mapping(address => bool) public hasVoted;
    mapping(address => uint256) public voterChoice;
    
    // Events
    event VoteCast(address indexed voter, uint256 indexed candidateId, uint256 timestamp);
    
    /**
     * @dev Constructor to initialize the voting system with predefined candidates
     * @param _electionName Name of the election
     * @param _electionDescription Description of the election
     * @param _candidateNames Array of candidate names
     * @param _candidateDescriptions Array of candidate descriptions
     * @param _votingDurationInMinutes Duration of voting period in minutes
     */
    constructor(
        string memory _electionName,
        string memory _electionDescription,
        string[] memory _candidateNames,
        string[] memory _candidateDescriptions,
        uint256 _votingDurationInMinutes
    ) {
        require(_candidateNames.length > 0, "Must have at least one candidate");
        require(_candidateNames.length == _candidateDescriptions.length, "Names and descriptions length mismatch");
        require(_votingDurationInMinutes > 0, "Voting duration must be greater than 0");
        
        electionName = _electionName;
        electionDescription = _electionDescription;
        
        // Add all candidates
        for (uint256 i = 0; i < _candidateNames.length; i++) {
            candidateCount++;
            candidates[candidateCount] = Candidate({
                id: candidateCount,
                name: _candidateNames[i],
                description: _candidateDescriptions[i],
                voteCount: 0
            });
        }
        
        // Start voting immediately
        votingActive = true;
        votingStartTime = block.timestamp;
        votingEndTime = block.timestamp + (_votingDurationInMinutes * 1 minutes);
    }
    
    /**
     * @dev Cast a vote for a candidate
     * @param _candidateId ID of the candidate to vote for
     */
    function vote(uint256 _candidateId) public {
        require(votingActive, "Voting is not active");
        require(block.timestamp >= votingStartTime, "Voting has not started yet");
        require(block.timestamp <= votingEndTime, "Voting has ended");
        require(!hasVoted[msg.sender], "You have already voted");
        require(_candidateId > 0 && _candidateId <= candidateCount, "Invalid candidate ID");
        
        // Record the vote
        hasVoted[msg.sender] = true;
        voterChoice[msg.sender] = _candidateId;
        
        // Increment candidate vote count
        candidates[_candidateId].voteCount++;
        totalVotes++;
        
        emit VoteCast(msg.sender, _candidateId, block.timestamp);
    }
    
    /**
     * @dev Get candidate details
     * @param _candidateId ID of the candidate
     */
    function getCandidate(uint256 _candidateId) public view returns (
        uint256 id,
        string memory name,
        string memory description,
        uint256 voteCount
    ) {
        require(_candidateId > 0 && _candidateId <= candidateCount, "Invalid candidate ID");
        Candidate memory c = candidates[_candidateId];
        return (c.id, c.name, c.description, c.voteCount);
    }
    
    /**
     * @dev Get all candidates
     */
    function getAllCandidates() public view returns (
        uint256[] memory ids,
        string[] memory names,
        string[] memory descriptions,
        uint256[] memory voteCounts
    ) {
        ids = new uint256[](candidateCount);
        names = new string[](candidateCount);
        descriptions = new string[](candidateCount);
        voteCounts = new uint256[](candidateCount);
        
        for (uint256 i = 1; i <= candidateCount; i++) {
            Candidate memory c = candidates[i];
            ids[i - 1] = c.id;
            names[i - 1] = c.name;
            descriptions[i - 1] = c.description;
            voteCounts[i - 1] = c.voteCount;
        }
        
        return (ids, names, descriptions, voteCounts);
    }
    
    /**
     * @dev Get voting status and timing information
     */
    function getVotingStatus() public view returns (
        bool isActive,
        uint256 startTime,
        uint256 endTime,
        uint256 currentTime,
        uint256 timeRemaining
    ) {
        currentTime = block.timestamp;
        
        if (votingActive && currentTime <= votingEndTime) {
            timeRemaining = votingEndTime - currentTime;
            isActive = true;
        } else {
            timeRemaining = 0;
            isActive = false;
        }
        
        return (isActive, votingStartTime, votingEndTime, currentTime, timeRemaining);
    }
    
    /**
     * @dev Get the winning candidate (can be called anytime to see current leader)
     */
    function getWinner() public view returns (
        uint256 winnerId,
        string memory winnerName,
        uint256 winnerVoteCount
    ) {
        require(candidateCount > 0, "No candidates available");
        
        uint256 maxVotes = 0;
        uint256 winningCandidateId = 0;
        
        for (uint256 i = 1; i <= candidateCount; i++) {
            if (candidates[i].voteCount > maxVotes) {
                maxVotes = candidates[i].voteCount;
                winningCandidateId = i;
            }
        }
        
        if (winningCandidateId > 0) {
            Candidate memory winner = candidates[winningCandidateId];
            return (winner.id, winner.name, winner.voteCount);
        }
        
        return (0, "No votes yet", 0);
    }
    
    /**
     * @dev Get voter details
     * @param _voter Address of the voter
     */
    function getVoterDetails(address _voter) public view returns (
        bool voted,
        uint256 candidateId
    ) {
        return (hasVoted[_voter], voterChoice[_voter]);
    }
}
