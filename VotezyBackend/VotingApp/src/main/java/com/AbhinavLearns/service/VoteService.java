package com.AbhinavLearns.service;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.AbhinavLearns.Exception.AccessNotAllowedException;
import com.AbhinavLearns.Exception.AlreadyVotedException;
import com.AbhinavLearns.Exception.ResourceNotFoundException;
import com.AbhinavLearns.model.Candidate;
import com.AbhinavLearns.model.ElectionSettings;
import com.AbhinavLearns.model.UserData;
import com.AbhinavLearns.model.Vote;
import com.AbhinavLearns.repository.CandidateRepository;
import com.AbhinavLearns.repository.ElectionRepository;
import com.AbhinavLearns.repository.UserDataRepository;
import com.AbhinavLearns.repository.VoteRepository;

import jakarta.transaction.Transactional;

@Service
public class VoteService {

	private CandidateRepository candRepo;
	private UserDataRepository userDataRepo;
	private VoteRepository voteRepo;
	private ElectionRepository electionRepo;
	public VoteService(CandidateRepository candRepo, UserDataRepository userDataRepo, VoteRepository voteRepo , ElectionRepository electionRepo) {
		this.candRepo = candRepo;
		this.userDataRepo = userDataRepo;
		this.voteRepo = voteRepo;
		this.electionRepo = electionRepo;
	}


	@Transactional
	@PreAuthorize("hasRole('USER')")
	public Vote castVoteUsingEmail(String email) {
		ElectionSettings election = electionRepo.findById(1l).orElse(null);
		if(!election.getElectionStarted()) {
			throw new RuntimeException("Election has not been started yet you cant vote yet");
		}
		if(election.getResultsDeclared()) {
			throw new RuntimeException("Election result has already been declared now you cant vote");
		}
		String voterEmail = SecurityContextHolder.getContext().getAuthentication().getName();
		UserData voter = userDataRepo.findByEmail(voterEmail).orElse(null);
		if(voter == null) {
			throw new ResourceNotFoundException("Voter by email : " + voterEmail  + " does not exist");
		}
		if(voter.getHasVoted()) {
			throw new AlreadyVotedException("Voter : " + voter.getName() + " has already voted");
		}
		if(voter.getIsBlocked()) {
			throw new RuntimeException("User is blocked cant vote");
		}
		Candidate candidate = candRepo.findByEmail(email).orElse(null);
		if(candidate == null) {
			throw new ResourceNotFoundException("Candidate by email : " + email + " does not exist");
		}
		else if(candidate.getIsBlocked()) {
			throw new AccessNotAllowedException("Candidate you are trying to vote is blocked due to some suspicious activity , try voting different candidate");
		}
		voter.setHasVoted(true);
		candidate.setVoteCount(candidate.getVoteCount()+1);
		Vote vote = new Vote(candidate , voter);
		Vote castedVote = voteRepo.save(vote);
		userDataRepo.save(voter);
		candRepo.save(candidate);
		return castedVote;
	}
	
	@Transactional
	@PreAuthorize("hasRole('USER')")
	public Vote castVoteUsingId(Long id) {
		ElectionSettings election = electionRepo.findById(1l).orElse(null);
		if(!election.getElectionStarted()) {
			throw new RuntimeException("Election has not been started yet you cant vote yet");
		}
		if(election.getResultsDeclared()) {
			throw new RuntimeException("Election result has already been declared now you cant vote");
		}
		String voterEmail = SecurityContextHolder.getContext().getAuthentication().getName();
		UserData voter = userDataRepo.findByEmail(voterEmail).orElse(null);
		if(voter == null) {
			throw new ResourceNotFoundException("Voter by email : " + voterEmail  + " does not exist");
		}
		if(voter.getHasVoted()) {
			throw new AlreadyVotedException("Voter : " + voter.getName() + " has already voted");
		}
		if(voter.getIsBlocked()) {
			throw new RuntimeException("User is blocked cant vote");
		}
		Candidate candidate = candRepo.findById(id).orElse(null);
		if(candidate == null) {
			throw new ResourceNotFoundException("Candidate by id : " + id + " does not exist");
		}
		else if(candidate.getIsBlocked()) {
			throw new AccessNotAllowedException("Candidate you are trying to vote is blocked due to some suspicious activity , try voting different candidate");
		}
		voter.setHasVoted(true);
		candidate.setVoteCount(candidate.getVoteCount()+1);
		Vote vote = new Vote(candidate , voter);
		Vote castedVote = voteRepo.save(vote);
		userDataRepo.save(voter);
		candRepo.save(candidate);
		return castedVote;
	}
	
	@PreAuthorize("hasRole('ADMIN')")
	public Long getTotalVotesCasted() {
		return voteRepo.getVoteCount();
	}
	
}
