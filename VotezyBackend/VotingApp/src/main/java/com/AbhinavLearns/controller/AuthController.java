package com.AbhinavLearns.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.AbhinavLearns.Exception.AccessNotAllowedException;
import com.AbhinavLearns.Exception.ResourceNotFoundException;
import com.AbhinavLearns.Exception.UserAlreadyExistsException;
import com.AbhinavLearns.dto.LoginRequestDTO;
import com.AbhinavLearns.dto.RegisterRequestDTO;
import com.AbhinavLearns.dto.RegisterResponseDTO;
import com.AbhinavLearns.model.UserData;
import com.AbhinavLearns.service.AuthService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/auth")
public class AuthController {

	
	private AuthService authServ;
	
	private AuthenticationManager authenticationManager;
	
	
	
	public AuthController(AuthService authServ, AuthenticationManager authenticationManager) {
		this.authServ = authServ;
		this.authenticationManager = authenticationManager;
	}



	@PostMapping("/registerVoter")
	public ResponseEntity<RegisterResponseDTO> registerVoter(@RequestBody @Valid RegisterRequestDTO req) {
		return new ResponseEntity<>(authServ.registerVoter(req) , HttpStatus.CREATED);
	}
	@PostMapping("/loginVoter")
	public ResponseEntity<Map<String, String>> loginUser(@RequestBody @Valid LoginRequestDTO loginRequestDTO){
		authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(loginRequestDTO.getEmail() , loginRequestDTO.getPassword()));
		return new ResponseEntity<>(Map.of("token" , authServ.generateToken(loginRequestDTO.getEmail())) , HttpStatus.OK);
	}
	
	@PostMapping("/registerAdmin")
	public ResponseEntity<RegisterResponseDTO> registerAdmin(@RequestBody @Valid RegisterRequestDTO req) throws UserAlreadyExistsException{
		return new ResponseEntity<RegisterResponseDTO>(authServ.registerAdmin(req) , HttpStatus.CREATED);
	}
	
	@PostMapping("/loginAdmin")
	public ResponseEntity<Map<String, String>> loginAdmin(@RequestBody @Valid LoginRequestDTO req) throws ResourceNotFoundException{
		authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(req.getEmail(), req.getPassword()));
		UserData  user = authServ.findByEmail(req.getEmail());
		if(!user.getRole().equals("ROLE_ADMIN")) {
			throw new AccessNotAllowedException("The user  trying to access does not admin authority");
		}
		return new ResponseEntity<>(Map.of("token" , authServ.generateToken(req.getEmail())) , HttpStatus.OK);
	}
	
	
	
}
