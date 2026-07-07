package com.AbhinavLearns.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CandidateRankingDTO {
	private Long ranking;
	private String name;
	private String party;
	private Long voteCount;
}
