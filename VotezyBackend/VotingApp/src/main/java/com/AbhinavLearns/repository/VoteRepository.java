package com.AbhinavLearns.repository;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.NativeQuery;

import com.AbhinavLearns.model.Vote;

public interface VoteRepository extends JpaRepository<Vote, Long>{
	@NativeQuery("Select Count(*) from votes")
	 Long getVoteCount();
}
