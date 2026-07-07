package com.AbhinavLearns.service;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.AbhinavLearns.Exception.ResourceNotFoundException;
import com.AbhinavLearns.Exception.UserAlreadyExistsException;
import com.AbhinavLearns.dto.RegisterRequestDTO;
import com.AbhinavLearns.dto.RegisterResponseDTO;
import com.AbhinavLearns.model.UserData;
import com.AbhinavLearns.repository.UserDataRepository;
import com.AbhinavLearns.util.JwtUtil;

@Service
public class AuthService {

	
	private UserDataRepository voterRepo;
	private PasswordEncoder passwordEncoder;
	private JwtUtil jwtUtil;
	

	public AuthService(UserDataRepository voterRepo, PasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
		this.voterRepo = voterRepo;
		this.passwordEncoder = passwordEncoder;
		this.jwtUtil = jwtUtil;
	}
	
	public UserData findByEmail(String email) throws ResourceNotFoundException{
		UserData user = voterRepo.findByEmail(email).orElse(null);
		if(user == null) {
			throw new ResourceNotFoundException("User by email : " + email + " does not exist");
		}
		return user;
	}

	public RegisterResponseDTO registerVoter(RegisterRequestDTO req) throws UserAlreadyExistsException{
		UserData voter = voterRepo.findByEmail(req.getEmail()).orElse(null);
		if(voter != null) {
			throw new UserAlreadyExistsException("User by email : " + req.getEmail() + " already exists ");
		}
		String encodedPass = passwordEncoder.encode(req.getPassword());
		UserData newVoter  = new UserData(req.getEmail(), req.getName(), false, null, encodedPass, "ROLE_USER");
		newVoter.setIsBlocked(false);
		voterRepo.save(newVoter);
		return new RegisterResponseDTO(newVoter.getId(), newVoter.getEmail() , newVoter.getName() , newVoter.getHasVoted());
	}
	
	public String generateToken(String email) throws ResourceNotFoundException{
		UserData user = findByEmail(email);
		return jwtUtil.getJwtToken(email,  user.getRole());
	}
	
	@PreAuthorize("hasRole('ADMIN')")
	public RegisterResponseDTO registerAdmin(RegisterRequestDTO reqDto) throws UserAlreadyExistsException{
		UserData userData = voterRepo.findByEmail(reqDto.getEmail()).orElse(null);
		if(userData != null ) {
			throw new UserAlreadyExistsException("User by email : " + reqDto.getEmail()+ " already exists");
		}
		String pass = passwordEncoder.encode(reqDto.getPassword());
	    UserData admin = new UserData(reqDto.getEmail(), reqDto.getName(), false, null, pass , "ROLE_ADMIN");
	    admin.setIsBlocked(false);
	    voterRepo.save(admin);
	    return new RegisterResponseDTO(admin.getId(), admin.getEmail(), admin.getName(), false);
	}
	
	}
