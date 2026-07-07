package com.AbhinavLearns.config;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import com.AbhinavLearns.filters.AccessDeniedEntryPoint;
import com.AbhinavLearns.filters.JwtEntryPoint;
import com.AbhinavLearns.filters.JwtRequestFilter;

@Configuration
public class SecurityConfig {

	@Autowired
	private JwtRequestFilter jwtRequestFilter;
	
	@Autowired
	private JwtEntryPoint jwtEntryPoint;
	
	@Autowired
	private AccessDeniedEntryPoint accessDeniedEntryPoint;
	
	
	@Bean
	public SecurityFilterChain defaultFilterChain(HttpSecurity http) throws Exception {
		http.authorizeHttpRequests((request) -> request
				.requestMatchers("/auth/registerVoter" , "/auth/loginVoter" , "/auth/loginAdmin").permitAll()
				.requestMatchers("/api/**").authenticated()
				.requestMatchers("/auth/registerAdmin").hasRole("ADMIN")
				.anyRequest().authenticated()
				).exceptionHandling(ex -> ex.authenticationEntryPoint(jwtEntryPoint).accessDeniedHandler(accessDeniedEntryPoint))
		.sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)
						);
		http.formLogin(form -> form.disable());
		http.addFilterBefore(jwtRequestFilter , UsernamePasswordAuthenticationFilter.class);
		http.csrf( csrf  -> csrf.disable());
		http.cors(cors -> cors.configurationSource(corsConfigurationSource()));
		return http.build();
	}
	
	@Bean
	public PasswordEncoder getPasswordEncoder() {
		return new BCryptPasswordEncoder();
	}
	
	@Bean
	public AuthenticationManager getAuthenticationManager(AuthenticationConfiguration ac) throws Exception {
		return ac.getAuthenticationManager();
	}
	
	
	@Bean
	public CorsConfigurationSource corsConfigurationSource() {
	    CorsConfiguration config = new CorsConfiguration();
	    config.setAllowedOrigins(List.of("http://localhost:5173")); // your React URL
	    config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
	    config.setAllowedHeaders(List.of("*"));
	    config.setAllowCredentials(true);
	    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
	    source.registerCorsConfiguration("/**" , config);  // wait, use this:
	    return source;
	}
}
