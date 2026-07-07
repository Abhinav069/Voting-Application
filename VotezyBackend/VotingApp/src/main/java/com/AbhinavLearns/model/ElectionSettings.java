package com.AbhinavLearns.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "election_settings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ElectionSettings {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	@NotNull(message = "election status cannot be null")
	@Column(name = "election_started" , nullable = false)
	private Boolean electionStarted;
	@NotNull(message="election result status cannot be null")
	@Column(name="election_declared" , nullable = false)
	private Boolean resultsDeclared;
}
