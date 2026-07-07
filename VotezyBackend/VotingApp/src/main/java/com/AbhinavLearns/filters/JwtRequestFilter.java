package com.AbhinavLearns.filters;

import java.io.IOException;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetails;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import com.AbhinavLearns.util.JwtUtil;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtRequestFilter extends OncePerRequestFilter{

   private JwtUtil jwtUtil;

   @Autowired
   public JwtRequestFilter(JwtUtil jwtUtil) {
	this.jwtUtil = jwtUtil;
}



   @Override
   protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
		throws ServletException, IOException {
	// TODO Auto-generated method stub
	   String email = null;
	   String authorizationHeader = request.getHeader("Authorization");
	   String jwtToken = null;
	   String role = null;
	   if(authorizationHeader != null && authorizationHeader.startsWith("Bearer")) {
		   jwtToken = authorizationHeader.substring(7);
		   email = jwtUtil.extractEmail(jwtToken);
		   role = jwtUtil.extractRole(jwtToken);
	   }
	   if(email != null && SecurityContextHolder.getContext().getAuthentication() == null) {
		   if(jwtUtil.validateToken(jwtToken, email)) {
			   UsernamePasswordAuthenticationToken authToken = new UsernamePasswordAuthenticationToken(email, null , List.of(new SimpleGrantedAuthority(role)));
			   authToken.setDetails(new WebAuthenticationDetails(request));
			   SecurityContextHolder.getContext().setAuthentication(authToken);
		   }
	   }
	   filterChain.doFilter(request, response);
   }
   
   
}
