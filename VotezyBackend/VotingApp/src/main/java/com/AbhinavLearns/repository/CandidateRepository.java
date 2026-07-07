package com.AbhinavLearns.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.NativeQuery;

import com.AbhinavLearns.dto.CandidateRankingDTO;
import com.AbhinavLearns.model.Candidate;




public interface CandidateRepository extends JpaRepository<Candidate, Long>{
	Optional<Candidate> findByEmail(String email);
	Optional<Candidate> findByParty(String party);
	List<Candidate> findByName(String name);
	
	@NativeQuery("Select * from candidates where vote_count = (Select max(vote_count)  from candidates where is_blocked = false) and is_blocked= false")
	List<Candidate> getCandidateWithMaximumVotes();
	
	@NativeQuery("Select Count(*) from candidates")
	Long getCandidateCount();
	
	@NativeQuery("Select Count(*) from candidates where is_blocked = true")
	Long getBlockedCandidateCount();
	
	@NativeQuery("SELECT DENSE_RANK() OVER(ORDER BY vote_count DESC) AS ranking , name , party , vote_count as voteCount FROM candidates where is_blocked = false ORDER BY vote_count DESC LIMIT 5")
	List<CandidateRankingDTO> getCandidatesWithHighestVotes();
}
