package com.AbhinavLearns.model;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserData {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	@Email
	@NotBlank(message = "voter email is required")
	@Column(unique = true , nullable = false)
	private String email;
	
	
	@NotBlank(message = "voter name is required ")
	@Column(nullable = false)
	private String name;
	
	@NotNull(message = "please provide vote status")
	@Column(name = "has_voted" , nullable = false)
	private Boolean hasVoted;
	
	@OneToOne(mappedBy = "voter" , cascade = CascadeType.ALL)
	@JsonIgnore
	private Vote vote;

	@JsonIgnore
	@NotNull(message="password is required")
	@Column(nullable = false)
	private String password;
	
	@NotNull(message="status is required")
	@Column(nullable = false)
	private Boolean isBlocked;
	
	@JsonIgnore
	private String role;
	public UserData(@Email @NotBlank String email, @NotBlank String name, @NotBlank Boolean hasVoted, Vote vote , String password , String role) {
		this.email = email;
		this.name = name;
		this.hasVoted = hasVoted;
		this.vote = vote;
		this.password  = password;
		this.role= role;
	}
	
	
	
}
