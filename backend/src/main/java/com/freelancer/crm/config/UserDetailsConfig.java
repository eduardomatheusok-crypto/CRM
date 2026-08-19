package com.freelancer.crm.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.provisioning.InMemoryUserDetailsManager;

@Configuration
public class UserDetailsConfig {

    @Bean
    public UserDetailsService userDetailsService() {
        UserDetails usuario1 = User.builder()
                .username("admin@email.com")
                .password("{noop}admin123")
                .roles("ADMIN")
                .build();

        UserDetails usuario2 = User.builder()
                .username("joaquim")
                .password("{noop}987")
                .roles("USER")
                .build();

        return new InMemoryUserDetailsManager(usuario1, usuario2);
    }
}
