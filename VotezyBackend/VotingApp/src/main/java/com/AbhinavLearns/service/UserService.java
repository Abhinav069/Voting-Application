package com.AbhinavLearns.service;

import java.util.List;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.AbhinavLearns.model.UserData;
import com.AbhinavLearns.repository.UserDataRepository;

@Service
public class UserService implements UserDetailsService{
 
	private UserDataRepository repo;    

	public UserService(UserDataRepository repo) {
		this.repo = repo;
	}



	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		UserData user = repo.findByEmail(username).orElse(null);
		if(user == null) {
			throw new UsernameNotFoundException("User by email : " + username + " does not exist" );
		}
		List<GrantedAuthority> auth = List.of(new SimpleGrantedAuthority(user.getRole()));
		return new User(user.getEmail() , user.getPassword()  , auth);
	}

}
