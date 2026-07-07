package com.AbhinavLearns.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import com.AbhinavLearns.config.SecurityConfig;
import com.AbhinavLearns.dto.CandidateRegisterDTO;
import com.AbhinavLearns.model.Candidate;
import com.AbhinavLearns.service.CandidateService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/candidate")
public class CandidateController {
	
	private CandidateService candiServ;
		
	
	public CandidateController(CandidateService candiServ) {
		this.candiServ = candiServ;
	}

	@GetMapping("/id/{id}")
	public ResponseEntity<Candidate> findById(@PathVariable(name="id") Long id){
		return new ResponseEntity<Candidate>(candiServ.findByCandidateId(id) , HttpStatus.FOUND);
	}
	
	@GetMapping("/name/{name}")
	public ResponseEntity<List<Candidate>> findByName(@PathVariable(name = "name") String name){
		return new ResponseEntity<List<Candidate>>(candiServ.findByCandidateName(name) , HttpStatus.FOUND);
	}
	
	@GetMapping("/party/{party}")
	public ResponseEntity<Candidate> findByParty(@PathVariable(name="party") String party){
		return new ResponseEntity<Candidate>(candiServ.findByCandidateParty(party) , HttpStatus.FOUND);
	}

	@GetMapping("/email/{email}")
	public ResponseEntity<Candidate> findByEmail(@PathVariable(name ="email") String email){
		return new ResponseEntity<Candidate>(candiServ.findCandidateByEmail(email)  , HttpStatus.FOUND);
	}
	
	@PostMapping("/register")
	public ResponseEntity<Candidate> registerCandidate(@Valid @RequestBody CandidateRegisterDTO candidateRegisterDTO){
		return new ResponseEntity<Candidate>(candiServ.registerCandidate(candidateRegisterDTO) , HttpStatus.CREATED);
	}
	
	@GetMapping("/findAll")
	public ResponseEntity<List<Candidate>> findAllCandidates(){
		return new ResponseEntity<List<Candidate>>(candiServ.findAllCandidate() , HttpStatus.OK);
	}
	
	@GetMapping("/candidateCount")
	public ResponseEntity<Map<String, Long>> getCandidateCount(){
		return new ResponseEntity<Map<String,Long>>(Map.of("candidateCount" , candiServ.getCandidateCount()) , HttpStatus.OK);
	}
	
	@GetMapping("/candidateCount/blocked")
	public ResponseEntity<Map<String, Long>> getBlockedCandidateCount(){
		return new ResponseEntity<Map<String,Long>>(Map.of("blockedCandidateCount" , candiServ.getBlockedCandidateCount()), HttpStatus.OK);
	}
	
	@PutMapping("/block/{email}")
	public ResponseEntity<Map<String, String>> blockCandidate(@PathVariable(name = "email") String email){
		return new ResponseEntity<Map<String,String>>(Map.of("message" , candiServ.blockCandidate(email)) , HttpStatus.OK);
	}
	
	@PutMapping("/unblock/{email}")
	public ResponseEntity<Map<String, String>> unblockCandidate(@PathVariable(name="email") String email){
		return new ResponseEntity<Map<String,String>>(Map.of("message" , candiServ.unblockCandidate(email)) , HttpStatus.OK);
	}
}
