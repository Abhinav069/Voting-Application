package com.AbhinavLearns.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "candidates")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Candidate {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	@Column(nullable=false)
	private String  name;
	@NotBlank(message="email cannot be null")
	@Column(unique = true, nullable = false)
	private String email;
	@NotBlank(message = "party cannot be null")
	@Column(unique = true, nullable = false)
	private String party;
	
	private Long voteCount = 0L;
	
	@Column(nullable=false)
	private String slogan;
	
	@OneToMany(mappedBy = "candidate")
	@JsonIgnore
	private List<Vote> votes ;

	@Column(nullable = false)
	private Boolean isBlocked;
	public Candidate( String name, String email, String party, List<Vote> votes , String slogan) {
		this.name = name;
		this.email = email;
		this.party = party;
		this.votes = votes;
		this.slogan = slogan;
	}
	
	
}
