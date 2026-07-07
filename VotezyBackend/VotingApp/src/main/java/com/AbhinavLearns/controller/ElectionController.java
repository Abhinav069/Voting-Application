package com.AbhinavLearns.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.AbhinavLearns.dto.CandidateRankingDTO;
import com.AbhinavLearns.model.Candidate;
import com.AbhinavLearns.model.ElectionSettings;
import com.AbhinavLearns.model.Result;
import com.AbhinavLearns.service.ElectionSettingService;
import com.AbhinavLearns.service.ResultService;

@RestController
@RequestMapping("/api/election")
public class ElectionController {

	private ElectionSettingService electionServ;
	private ResultService resultServ;
	
	
	public ElectionController(ElectionSettingService electionServ, ResultService resultServ) {
		this.electionServ = electionServ;
		this.resultServ = resultServ;
	}
	
	@PostMapping("/startElection")
	public  ResponseEntity<Map<String, String>> startElection() {
		return new ResponseEntity<Map<String,String>>(Map.of("message" , electionServ.startElection()) , HttpStatus.OK);
	}
	
	@PostMapping("/declare")
	public ResponseEntity<Map<String, ?>> declareElectionResult(){
		String msg = electionServ.declareResults();
		List<Result> resultList = resultServ.declareElectionResults();
		return new ResponseEntity<>(Map.of("message" , msg , "results" , resultList ) , HttpStatus.OK);
	}
	
	@GetMapping("/getResult")
	public ResponseEntity<List<Result>> getResult(){
		return new ResponseEntity<List<Result>>(resultServ.getElectionResult() , HttpStatus.OK);
	}
	
	@GetMapping("/status")
	public ResponseEntity<ElectionSettings> getElectionSettings(){
		return new ResponseEntity<ElectionSettings>(electionServ.getElectionSettings() , HttpStatus.OK);
	}
	
	@GetMapping("/topCandidates")
	public ResponseEntity<List<CandidateRankingDTO>> getCandidatesWithHighestVotes(){
		return new ResponseEntity<List<CandidateRankingDTO>>(resultServ.getCandidatesWithHighestVotes() , HttpStatus.OK);
	}
}
