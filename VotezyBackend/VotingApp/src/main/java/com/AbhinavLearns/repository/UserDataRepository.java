package com.AbhinavLearns.repository;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.NativeQuery;

import com.AbhinavLearns.model.UserData;


public interface UserDataRepository extends JpaRepository<UserData, Long>{
           Optional<UserData>  findByEmail(String email);
           
           @NativeQuery("Select Count(*) from users where role='ROLE_USER' ")
           Long getVoterCount();
           
           @NativeQuery("Select Count(*) from users where role='ROLE_USER' and is_blocked=true")
           Long getBlockedVoterCount();
           
           @NativeQuery("Select Count(*) from users where role='ROLE_USER' and has_voted=true ")
           Long getVotersAlreadyVotedCount();
           
           @NativeQuery(value = "Select * from users where role = 'ROLE_USER' " , 
        		   countQuery =  "Select Count(*) from users where role = 'ROLE_USER'")
           Page<UserData> getAllVoters(Pageable pageable);
           
           @NativeQuery(value = "Select * from users where role = 'ROLE_USER' and is_blocked = true",
        		   countQuery = "Select Count(*) from users where role ='ROLE_USER' and is_blocked = true ")
           Page<UserData> getAllBlockedVoters(Pageable pageable);
           
           @NativeQuery(value="Select * from users where role='ROLE_USER' and has_voted = true" , 
        		   countQuery = "Select Count(*) from users where role='ROLE_USER' and has_voted = true")
           Page<UserData> getAllVotersAlreadyVoted(Pageable pageable);
           
           @NativeQuery(value = "Select * from users where role  = 'ROLE_USER' and has_voted= false" , 
        		   countQuery = "Select Count(*) from users where role='ROLE_USER' and has_voted = false")
           Page<UserData> getAllVotersNotVoted(Pageable pageable);
}
