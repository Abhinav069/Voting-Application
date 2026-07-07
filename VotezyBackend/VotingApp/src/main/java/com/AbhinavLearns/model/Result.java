package com.AbhinavLearns.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
public class Result {
	@Id
	private Long winnerId;
	@Column(name="winner_name" , nullable = false)
	private String winnerName;
	@Column(name="party" , nullable = false)
	private String winnerParty;
	@Column(name = "vote_count" , nullable=false)
	private Long voteCount;
}
