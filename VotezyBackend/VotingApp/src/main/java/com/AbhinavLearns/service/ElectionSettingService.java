package com.AbhinavLearns.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import com.AbhinavLearns.model.ElectionSettings;
import com.AbhinavLearns.repository.ElectionRepository;

@Service
public class ElectionSettingService {

	@Autowired
	private ElectionRepository electionRepo;
	
	@PreAuthorize("hasRole('ADMIN')")
	public String startElection() {
		ElectionSettings election = electionRepo.findById(1L).orElse(null);
		election.setElectionStarted(true);
		electionRepo.save(election);
		return "Election has succesfull started";
	}
	@PreAuthorize("hasRole('ADMIN')")
	public String declareResults() {
		ElectionSettings election = electionRepo.findById(1L).orElse(null);
		if(!election.getElectionStarted()) {
			throw new RuntimeException("Election has not started yet");
		}
		if(election.getResultsDeclared()) {
			throw new RuntimeException("Election has already been declared");
		}
		election.setResultsDeclared(true);
		electionRepo.save(election);
		return "Result succesfully declared";
	}
	
	public ElectionSettings getElectionSettings() {
		ElectionSettings election = electionRepo.findById(1L).orElse(null);
		return election;
	}
}
