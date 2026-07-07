package com.AbhinavLearns.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.AbhinavLearns.model.Vote;
import com.AbhinavLearns.service.VoteService;

@RestController
@RequestMapping("/api/voting")
public class VoteController {
	private VoteService voteService;

	public VoteController(VoteService voteService) {
		this.voteService = voteService;
	}
	
	@PostMapping("/castVoteUsingEmail/{email}")
	public ResponseEntity<Vote> castVote(@PathVariable(name = "email")String email){
		return new ResponseEntity<Vote>(voteService.castVoteUsingEmail(email) , HttpStatus.OK);
	}
	@PostMapping("/castVoteUsingId/{id}")
	public ResponseEntity<Vote> castVoteUsingId(@PathVariable(name = "id") Long id){
		return new ResponseEntity<Vote>(voteService.castVoteUsingId(id) , HttpStatus.OK);
	}
	
	@GetMapping("/voteCount")
	public ResponseEntity<Map<String, Long>> getTotalVoteCount(){
		return new ResponseEntity<Map<String,Long>>(Map.of("voteCount" , voteService.getTotalVotesCasted()) , HttpStatus.OK);
	}
}
