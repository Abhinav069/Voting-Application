package com.AbhinavLearns.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CandidateRegisterDTO {
	@NotBlank(message = "Candidate party is required ")
	private String party;
	@NotBlank(message = "slogan is required")
	private String slogan;
}
