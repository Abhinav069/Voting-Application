package com.AbhinavLearns.service;

import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.AbhinavLearns.Exception.ResourceNotFoundException;
import com.AbhinavLearns.model.Candidate;
import com.AbhinavLearns.model.UserData;
import com.AbhinavLearns.model.Vote;
import com.AbhinavLearns.repository.CandidateRepository;
import com.AbhinavLearns.repository.UserDataRepository;
import com.AbhinavLearns.repository.VoteRepository;

import jakarta.transaction.Transactional;

@Service
public class UserDataService {

	private UserDataRepository userRepo;
	private CandidateRepository candidateRepo;
	private VoteRepository voteRepo;
	
	public UserDataService(UserDataRepository userRepo, CandidateRepository candidateRepo , VoteRepository voteRepo) {
		this.userRepo = userRepo;
		this.candidateRepo = candidateRepo;
		this.voteRepo = voteRepo;
	}

	@Transactional
	public UserData changeNameOfUser(String name) {
		String email  = SecurityContextHolder.getContext().getAuthentication().getName();
		UserData user = userRepo.findByEmail(email).orElse(null);
		if(user == null) {
			throw new ResourceNotFoundException("User by email : " + email + " does not exist");
		}
		user.setName(name);
		Candidate candidate = candidateRepo.findByEmail(email).orElse(null);
		if(candidate != null) {
			candidate.setName(name);
			candidateRepo.save(candidate);
		}
		return userRepo.save(user);
	}
	
	public UserData findById(Long id) {
		UserData user = userRepo.findById(id).orElse(null);
		if(user == null) {
			throw new ResourceNotFoundException("Invalid id , User by id : " + id + " does not exist");
		}
		return user;
	}
	
	public UserData findByEmail(String email) {
		UserData user = userRepo.findByEmail(email).orElse(null);
		if(user == null ) {
			throw new ResourceNotFoundException("User by email " + email +  " does not exist");
		}
		return user;
	}
	

	@PreAuthorize("hasRole('ADMIN')")
	public String blockVoter(String email) {
		UserData voter = userRepo.findByEmail(email).orElse(null);
		if(voter == null) {
			throw new ResourceNotFoundException("User by email : " + email  + " does not exist");
		}
		if(voter.getIsBlocked()) {
			throw new RuntimeException("User is Already Blocked");
		}
		voter.setIsBlocked(true);
		userRepo.save(voter);
		return "Voter Successfully blocked" ;
	}
	
	@PreAuthorize("hasRole('ADMIN')")
	public Page<UserData> findAllVoters(int pageNumber , int pageSize){
		Pageable pageable = PageRequest.of(pageNumber, pageSize);
		Page<UserData> result =  userRepo.findAll(pageable);
		if(result.isEmpty()) {
			throw new ResourceNotFoundException("NO results yet");
		}
		return result;
	}
	
	@PreAuthorize("hasRole('ADMIN')")
	public Page<UserData> getAllVotersNotAdmin(int pageNumber , int pageSize){
		Pageable pageable = PageRequest.of(pageNumber, pageSize);
		Page<UserData> result = userRepo.getAllVoters(pageable);
		if(result.isEmpty()) {
			throw new ResourceNotFoundException("No Results found");
		}
		return result;
	}
	
	@PreAuthorize("hasRole('ADMIN')")
	public String unblockVoter(String email) {
		UserData voter = userRepo.findByEmail(email).orElse(null);
		if(voter == null) {
			throw new ResourceNotFoundException("Voter by email : "+ email + " does not exist");
		}
		voter.setIsBlocked(false);
		userRepo.save(voter);
		return "Voter succesfully enabled";
	}
	
	
	public Long getVoterCount() {
		return userRepo.getVoterCount();
	}
	
	public UserData getMyInfo() {
		String email  = SecurityContextHolder.getContext().getAuthentication().getName();
		return userRepo.findByEmail(email).orElse(null);
	}
	
	@PreAuthorize("hasRole('ADMIN')")
	public Long getBlockedVoterCount() {
		return userRepo.getBlockedVoterCount();
	}
	
	@PreAuthorize("hasRole('ADMIN')")
	public Long getVotersAlreadyVotedCount() {
		return userRepo.getVotersAlreadyVotedCount();
	}
	
	@PreAuthorize("hasRole('ADMIN')")
	public Page<UserData> getBlockedVoters(int pageNum , int pageSize){
		Pageable pageable = PageRequest.of(pageNum, pageSize);
		return userRepo.getAllBlockedVoters(pageable);
	}
	
	@PreAuthorize("hasRole('ADMIN')")
	public Page<UserData> getVotersAlreadyVoted(int pageNum , int pageSize){
		Pageable pageable = PageRequest.of(pageNum, pageSize);
		return userRepo.getAllVotersAlreadyVoted(pageable);
	}
	
	@PreAuthorize("hasRole('ADMIN')")
	public Page<UserData> getVotersNotVotedYet(int pageNum , int pageSize){
		Pageable pageable = PageRequest.of(pageNum, pageSize);
		return userRepo.getAllVotersNotVoted(pageable);
	}
}
