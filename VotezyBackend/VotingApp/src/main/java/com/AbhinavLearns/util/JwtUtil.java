package com.AbhinavLearns.util;

import java.util.Date;
import java.util.Map;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jws;
import io.jsonwebtoken.JwtParser;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtil {

	@Value("${secret.key}")
	private String secretKey;
	
	private SecretKey getSigningKey() {
		SecretKey signingKey = Keys.hmacShaKeyFor(secretKey.getBytes());
		return signingKey;
	}
	
	public String getJwtToken(String email , String role) {
		return Jwts.builder()
				.setSubject(email)
				.setIssuedAt(new Date(System.currentTimeMillis()))
				.setExpiration(new Date(System.currentTimeMillis() + 1000 * 60 * 60))
				.signWith(getSigningKey())
				.addClaims(Map.of("role" , role))
				.compact();
		
	}
	
	public Claims extractClaims(String token) { 
		JwtParser parser = Jwts.parserBuilder().setSigningKey(getSigningKey()).build();
		Jws<Claims> jwsClaims = parser.parseClaimsJws(token);
		return jwsClaims.getBody();
	}
	
	public String extractRole(String token){
		return extractClaims(token).get("role", String.class);
	}
	
	public String extractEmail(String token) {
		return extractClaims(token).getSubject();
	}
	public boolean isTokenExpired(String token) {
		return extractClaims(token).getExpiration().before(new Date());
	}
	
	public boolean validateToken(String token , String email) {
		return extractClaims(token).getSubject().equalsIgnoreCase(email) && !isTokenExpired(token);
	}
}
