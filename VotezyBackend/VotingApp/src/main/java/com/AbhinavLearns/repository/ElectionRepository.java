package com.AbhinavLearns.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.AbhinavLearns.model.ElectionSettings;

public interface ElectionRepository extends JpaRepository<ElectionSettings, Long> {

}
