package com.AbhinavLearns.util;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

public class PasswordTesting {

	public static void main(String [] args) {
		PasswordEncoder pe = new BCryptPasswordEncoder();
		
	}
}
