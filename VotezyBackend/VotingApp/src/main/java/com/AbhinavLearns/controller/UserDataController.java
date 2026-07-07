package com.AbhinavLearns.controller;

import java.util.Map;

import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.AbhinavLearns.model.UserData;
import com.AbhinavLearns.service.UserDataService;

@RestController
@RequestMapping("/api/users")
public class UserDataController {
	
	private UserDataService userDataService;

	public UserDataController(UserDataService userDataService) {
		this.userDataService = userDataService;
	}
	
	@GetMapping("/id/{id}")
	public ResponseEntity<UserData> getUserById(@PathVariable(name="id") Long id){
		return new ResponseEntity<UserData>(userDataService.findById(id) , HttpStatus.FOUND);
	}
	
	@GetMapping("/email/{email}")
	public ResponseEntity<UserData> getUserByEmail(@PathVariable(name = "email") String email){
		return new ResponseEntity<UserData>(userDataService.findByEmail(email) , HttpStatus.FOUND);
	}
	
	@PutMapping("/changeName")
	public ResponseEntity<UserData> changeUserName(@RequestBody Map<String, String> map) {
		return new ResponseEntity<UserData>(userDataService.changeNameOfUser(map.get("name")) , HttpStatus.OK);
	}

	@PutMapping("/blockVoter/{email}")
	public ResponseEntity<Map<String, String>> blockVoter(@PathVariable(name = "email") String email){
		return new ResponseEntity<>(Map.of("message" , userDataService.blockVoter(email)) , HttpStatus.OK);
	}
	
	@GetMapping("/getAllVoters/{pageNum}/{pagesize}")
	public ResponseEntity<Page<UserData>> getAllVoters(@PathVariable(name="pageNum") int pageNum , @PathVariable(name="pageSize") int pageSize){
		return new ResponseEntity<>(userDataService.findAllVoters(pageNum, pageSize) , HttpStatus.FOUND);
	}
	@PutMapping("/unblockVoter/{email}")
	public ResponseEntity<Map<String, String>>  unblockVoter(@PathVariable(name="email") String email){
		return new ResponseEntity<>(Map.of("message" ,  userDataService.unblockVoter(email)) , HttpStatus.OK);
	}
	
	@GetMapping("/voterCount")
	public ResponseEntity<Map<String, Long>> getVoterCount(){
		return new ResponseEntity<Map<String,Long>>(Map.of("voterCount" , userDataService.getVoterCount()) , HttpStatus.OK);
	}
	
	@GetMapping("/me")
	public ResponseEntity<UserData> getMyInfo(){
		return new ResponseEntity<UserData>(userDataService.getMyInfo() , HttpStatus.OK);
	}
	
	@GetMapping("/voterCount/blocked")
	public ResponseEntity<Map<String, Long>> getBlockedVotersCount(){
		return new ResponseEntity<Map<String,Long>>(Map.of("blockedVoterCount" , userDataService.getBlockedVoterCount()), HttpStatus.OK );
	}
	
	@GetMapping("/voterCount/alreadyVoted")
	public ResponseEntity<Map<String, Long>> getVoterAlreadyVotedCount(){
		return new ResponseEntity<Map<String,Long>>(Map.of("alreadyVotedVoterCount" , userDataService.getVotersAlreadyVotedCount()) , HttpStatus.OK );
	}
	
	@GetMapping("/allVoters/{pageNumber}/{pageSize}")
	public ResponseEntity<Page<UserData>> getAllVotersNotAdmin(@PathVariable int pageNumber ,@PathVariable int pageSize){
		return new ResponseEntity<Page<UserData>>(userDataService.getAllVotersNotAdmin(pageNumber, pageSize) , HttpStatus.OK);
	}
	
	@GetMapping("/blockedVoters/{pageNum}/{pageSize}")
	public ResponseEntity<Page<UserData>> getBlockedVoters(@PathVariable int pageNum , @PathVariable int pageSize){
		return new ResponseEntity<Page<UserData>>(userDataService.getBlockedVoters(pageNum , pageSize) , HttpStatus.OK);
	}
	
	@GetMapping("/votersNotVoted/{pageNum}/{pageSize}")
	public ResponseEntity<Page<UserData>> getVotersNotVotedYet(@PathVariable int pageNum , @PathVariable int pageSize){
		return new ResponseEntity<Page<UserData>>(userDataService.getVotersNotVotedYet(pageNum  , pageSize) , HttpStatus.OK);
	}
	
	@GetMapping("votersAlreadyVoted/{pageNum}/{pageSize}")
	public ResponseEntity<Page<UserData>> getVotersAlreadyVoted(@PathVariable int pageNum , @PathVariable int pageSize){
		return new ResponseEntity<Page<UserData>>(userDataService.getVotersAlreadyVoted(pageNum, pageSize) , HttpStatus.OK);
	}
}
