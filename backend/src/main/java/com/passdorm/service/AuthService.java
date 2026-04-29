package com.passdorm.service;

import com.passdorm.dto.LoginRequest;
import com.passdorm.dto.LoginResponse;
import com.passdorm.entity.Utilisateur;
import com.passdorm.repository.UtilisateurRepository;
import com.passdorm.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserDetailsService userDetailsService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UtilisateurRepository utilisateurRepository;

    public LoginResponse authenticateProvider(LoginRequest loginRequest) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        final UserDetails userDetails = userDetailsService.loadUserByUsername(loginRequest.getEmail());
        final String jwt = jwtUtil.generateToken(userDetails);

        Utilisateur user = utilisateurRepository.findByEmail(loginRequest.getEmail()).orElseThrow();

        return new LoginResponse(jwt, user.getRole(), user.getNom(), user.getPrenom());
    }
}
