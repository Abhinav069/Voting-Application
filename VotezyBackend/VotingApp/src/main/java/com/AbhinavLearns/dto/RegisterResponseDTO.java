package com.AbhinavLearns.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class RegisterResponseDTO {
	private Long id;
	private String email;
	private String name;
	private Boolean hasVoted;
}
