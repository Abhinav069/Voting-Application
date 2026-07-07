package com.AbhinavLearns.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import com.AbhinavLearns.dto.CandidateRankingDTO;
import com.AbhinavLearns.model.Candidate;
import com.AbhinavLearns.model.ElectionSettings;
import com.AbhinavLearns.model.Result;
import com.AbhinavLearns.repository.CandidateRepository;
import com.AbhinavLearns.repository.ElectionRepository;
import com.AbhinavLearns.repository.ResultRepository;

@Service
public class ResultService {


	private ElectionRepository electionRepo;

	private CandidateRepository candidateRepository;

	private ResultRepository resultRepo;
	public ResultService(ElectionRepository electionRepo, CandidateRepository candidateRepository , ResultRepository resultRepo) {
		this.electionRepo = electionRepo;
		this.candidateRepository = candidateRepository;
		this.resultRepo = resultRepo;
	}
	
	@PreAuthorize("hasRole('ADMIN')")
	public List<Result> declareElectionResults(){
		ElectionSettings election  = electionRepo.findById(1l).orElse(null);
		if(!election.getResultsDeclared()) {
			throw new RuntimeException("Election result has not been declard yet");
		}
		List<Candidate> listWinner = candidateRepository.getCandidateWithMaximumVotes();
		if(listWinner.isEmpty()) {
			throw new RuntimeException("All the candidates have been blocked");
		}
		List<Result> resultList  = new ArrayList<>();
		for(Candidate cand : listWinner) {
			resultList.add(new Result(cand.getId(), cand.getName(), cand.getParty(), cand.getVoteCount()));
		}
		resultRepo.saveAll(resultList);
		return resultList;
	}
	public List<Result> getElectionResult(){
		return resultRepo.findAll();
	}

	public List<CandidateRankingDTO> getCandidatesWithHighestVotes(){
		ElectionSettings election  = electionRepo.findById(1l).orElse(null);
		if(!election.getResultsDeclared()) {
			throw new RuntimeException("Election result has not been declared yet");
		}
		return candidateRepository.getCandidatesWithHighestVotes();
	}
}
