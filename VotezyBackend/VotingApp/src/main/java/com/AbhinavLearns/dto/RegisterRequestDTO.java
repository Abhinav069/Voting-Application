package com.AbhinavLearns.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class RegisterRequestDTO {
	@Email(message = "email format should be valid ")
	@NotBlank(message = "email is required")
	private String email;
	@NotBlank(message = "name is required")
	private String name;
	@NotBlank(message = "password id required")
	@Size(min = 6 , message = "password  should at least be of length 6 ")
	private String password;
	
	
}
