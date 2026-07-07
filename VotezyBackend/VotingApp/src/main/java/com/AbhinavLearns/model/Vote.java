package com.AbhinavLearns.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "votes")
public class Vote {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@ManyToOne
	@NotNull(message = "")
	@JoinColumn(name = "candidate_id")
	@JsonIgnore
	private Candidate candidate;
	
	@OneToOne
	@NotNull
	@JoinColumn(name = "voter_id" , unique = true)
	@JsonIgnore
	private UserData voter;
	
	@JsonProperty("candidate_id")
	public Long getCandidateId() {
		return candidate.getId();
	}
	@JsonProperty("voter_id")
	public Long getVoterId() {
		return voter.getId();
	}
	public Vote(@NotNull(message = "") Candidate candidate, @NotNull UserData voter) {
		this.candidate = candidate;
		this.voter = voter;
	}
	
	
	
}
