package com.AbhinavLearns.Exception;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

	@ExceptionHandler(AccessNotAllowedException.class)
	public ResponseEntity<ErrorResponse> handleAccessNotAllowedException(AccessNotAllowedException ex){
		return new ResponseEntity<ErrorResponse>(new ErrorResponse(ex.getMessage() , HttpStatus.FORBIDDEN.value()) , HttpStatus.FORBIDDEN);
	}
	
	@ExceptionHandler(ResourceNotFoundException.class)
	public ResponseEntity<ErrorResponse> handleResourceNotFoundException(ResourceNotFoundException ex){
		return new ResponseEntity<ErrorResponse>(new ErrorResponse(ex.getMessage() , HttpStatus.NOT_FOUND.value()) , HttpStatus.NOT_FOUND);
	}
	
	@ExceptionHandler(UserAlreadyExistsException.class)
	public ResponseEntity<ErrorResponse> handleUserAlreadyExistsException(UserAlreadyExistsException ex){
		return new ResponseEntity<ErrorResponse>(new ErrorResponse(ex.getMessage()  , HttpStatus.CONFLICT.value()) , HttpStatus.CONFLICT);
	}
	
	@ExceptionHandler(MethodArgumentNotValidException.class)
	public ResponseEntity<Map<String, String>> handleMethodArgumentNotValidException(MethodArgumentNotValidException ex){
	           Map<String, String> map = new HashMap<>();
		       BindingResult bs = ex.getBindingResult();
	           List<FieldError> fieldErrors = ex.getFieldErrors();
	           for(FieldError fieldError : fieldErrors) {
	        	   map.put(fieldError.getField(), fieldError.getDefaultMessage());
	           }
	           return new ResponseEntity<>(map , HttpStatus.BAD_REQUEST);
	}
	
	@ExceptionHandler(Exception.class)
	public ResponseEntity<ErrorResponse> handleException(Exception ex){
		return new ResponseEntity<>(new ErrorResponse(ex.getMessage() , HttpStatus.BAD_REQUEST.value()) , HttpStatus.BAD_REQUEST);
	}
}
