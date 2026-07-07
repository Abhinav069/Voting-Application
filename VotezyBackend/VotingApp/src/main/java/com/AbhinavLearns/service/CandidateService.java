package com.AbhinavLearns.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.security.access.prepost.PostAuthorize;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.AbhinavLearns.Exception.AccessNotAllowedException;
import com.AbhinavLearns.Exception.ResourceNotFoundException;
import com.AbhinavLearns.Exception.UserAlreadyExistsException;
import com.AbhinavLearns.controller.*;
import com.AbhinavLearns.dto.CandidateRegisterDTO;
import com.AbhinavLearns.model.Candidate;
import com.AbhinavLearns.model.ElectionSettings;
import com.AbhinavLearns.model.UserData;
import com.AbhinavLearns.repository.CandidateRepository;
import com.AbhinavLearns.repository.ElectionRepository;
import com.AbhinavLearns.repository.UserDataRepository;

@Service
public class CandidateService {

    

	private UserDataRepository userRepo;
	private CandidateRepository candidateRepo;
	private ElectionRepository electionRepo;
	
	public CandidateService(UserDataRepository userRepo, CandidateRepository candidateRepo , ElectionRepository electionRepo) {
		this.userRepo = userRepo;
		this.candidateRepo = candidateRepo;
		this.electionRepo = electionRepo;
	}
	
	public Candidate findCandidateByEmail(String email) {
		Candidate candidate = candidateRepo.findByEmail(email).orElse(null);
		if(candidate  == null) {
			throw new ResourceNotFoundException("Candidate by email : " + email + " does not exist ");
		}
		return candidate;
	}
	
	public Candidate findByCandidateParty(String party) {
		Candidate candidate = candidateRepo.findByParty(party).orElse(null);
		if(candidate == null) {
			throw new ResourceNotFoundException("Candidate by party : " + party  +" does not exist");
		}
		return candidate;
	}
	
	public List<Candidate> findByCandidateName(String name) {
		List<Candidate> candidateList = candidateRepo.findByName(name);
		if(candidateList.isEmpty()) {
			throw new ResourceNotFoundException("No candidate exists by the name : " + name);
		}
		return candidateList;
	}
	public Candidate findByCandidateId(Long id) {
		Candidate candidate = candidateRepo.findById(id).orElse(null);
		if(candidate == null) {
			throw new ResourceNotFoundException("Invalid id  , candidate by id : " + id + " does not exist");
		}
		return candidate;
	}
	
	@PreAuthorize("hasRole('USER')")
	public Candidate registerCandidate(CandidateRegisterDTO candidateRegisterDTO) {
		ElectionSettings election = electionRepo.findById(1l).orElse(null);
		if(election.getElectionStarted()) {
			throw new RuntimeException("Election has already started now no new candidate can be registered");
		}
		if(election.getResultsDeclared()) {
			throw new RuntimeException("Election result has already been declared now no new candidate can be registered");
		}
		
		String email = SecurityContextHolder.getContext().getAuthentication().getName();
		Candidate  cand= candidateRepo.findByEmail(email).orElse(null);
		
		if(cand != null) {
			if(cand.getIsBlocked()) {
				throw new AccessNotAllowedException("User is blocked to register as candidate , due to some suspicious activity");
			}
			throw new UserAlreadyExistsException("Candidate by email : " + email  + " already registered ");
		}
		cand = candidateRepo.findByParty(candidateRegisterDTO.getParty()).orElse(null);
		if(cand !=null) {
			throw new UserAlreadyExistsException("Candidate by party : " + candidateRegisterDTO.getParty() + " already exists try choosing a different party");
		}
		UserData voter = userRepo.findByEmail(email).orElse(null);
		if(voter == null) {
			throw new ResourceNotFoundException("You have to be a voter first to register as a candidate , first register as voter");
		}
		
		Candidate  candidate  = new Candidate(voter.getName(), email, candidateRegisterDTO.getParty() , new ArrayList<>() , candidateRegisterDTO.getSlogan());
		candidate.setIsBlocked(false);
		Candidate registeredCandidate = candidateRepo.save(candidate);
		return registeredCandidate;
	}
	
	public List<Candidate> findAllCandidate(){
		List<Candidate> candidateList = candidateRepo.findAll();
		if(candidateList.isEmpty()) {
			throw new ResourceNotFoundException("there is no registered candidate at this point of time");
		}
		return candidateList;
	}
	
	
	public Long getCandidateCount() {
		return candidateRepo.getCandidateCount();
	}
	
	@PreAuthorize("hasRole('ADMIN')")
	public Long getBlockedCandidateCount() {
		return candidateRepo.getBlockedCandidateCount();
	}
	
	@PreAuthorize("hasRole('ADMIN')")
	public String blockCandidate(String email) {
		Candidate candidate = findCandidateByEmail(email);
		if(candidate.getIsBlocked()) {
			throw new RuntimeException("Candidate is already blocked ");
		}
		candidate.setIsBlocked(true);
		candidateRepo.save(candidate);
		return "Candidate succesfully blocked " ;
	}
	
	@PreAuthorize("hasRole('ADMIN')")
	public String unblockCandidate(String email) {
		Candidate candidate = findCandidateByEmail(email);
		if(!candidate.getIsBlocked()) {
			throw new RuntimeException("Candidate is already unblocked");
		}
		candidate.setIsBlocked(false);
		candidateRepo.save(candidate);
		return "Candidate succesfully unblocked " ;
	}
	

}
