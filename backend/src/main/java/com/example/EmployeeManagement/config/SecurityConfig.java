package com.example.EmployeeManagement.config;

import jakarta.servlet.Filter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
public class SecurityConfig {
    private final JwtFilter jwtFilter;

    public SecurityConfig(JwtFilter jwtFilter) {
        this.jwtFilter = jwtFilter;
    }

    @Value("${app.cors.allowed-origins}")
    private List<String> allowedOrigins;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource(){
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(allowedOrigins);
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("Authorization", "Content-Type"));
        config.setAllowCredentials(true);
        config.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    @Bean
    SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .cors(Customizer.withDefaults())
                .csrf(AbstractHttpConfigurer::disable)
                .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .exceptionHandling(ex ->
                        ex.authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED))
                )
                .authorizeHttpRequests(auth ->
                        auth

                                //Public endpoints
                                .requestMatchers(HttpMethod.POST, "/api/auth/register", "/api/auth/login","/api/auth/logout","/api/auth/refresh").permitAll()

                                //auth private
                                .requestMatchers(HttpMethod.PATCH,"/api/auth/profile").authenticated()
                                .requestMatchers(HttpMethod.GET, "/api/auth/me").authenticated()

                                //employee
                                .requestMatchers(HttpMethod.GET,"/api/employee/all").hasAnyRole("HR", "MANAGER")
                                .requestMatchers(HttpMethod.GET,"/api/employee/overview").hasAnyRole("HR", "MANAGER")
                                .requestMatchers(HttpMethod.GET,"/api/employee/stats").hasAnyRole("HR", "MANAGER")
                                .requestMatchers(HttpMethod.GET,"/api/employee/leave-activity").hasAnyRole("HR", "MANAGER")
                                .requestMatchers(HttpMethod.GET,"/api/employee").authenticated()

                                //hr work
                                .requestMatchers(HttpMethod.PUT, "/api/hr/*").hasRole("HR")
                                .requestMatchers(HttpMethod.PATCH, "/api/hr/*").hasRole("HR")
                                .requestMatchers(HttpMethod.GET, "/api/hr/*").hasRole("HR")

                                //departments
                                .requestMatchers(HttpMethod.POST,"/api/department").hasRole("HR")
                                .requestMatchers(HttpMethod.GET, "/api/department").authenticated()

                                //leave type post and get
                                .requestMatchers(HttpMethod.POST, "/api/leavetype").hasRole("HR")
                                .requestMatchers(HttpMethod.GET, "/api/leavetype").authenticated()

                                //Holidays post and get
                                .requestMatchers(HttpMethod.POST, "/api/holidays/**").hasRole("HR")
                                .requestMatchers(HttpMethod.DELETE, "/api/holidays/**").hasRole("HR")
                                .requestMatchers(HttpMethod.GET, "/api/holidays").authenticated()

                                //leave balance sheet table
                                .requestMatchers(HttpMethod.POST, "/api/leavebalance").hasRole("HR")
                                .requestMatchers(HttpMethod.GET, "/api/leavebalance/*").hasAnyRole("HR", "MANAGER")

                                //leave Request
                                .requestMatchers(HttpMethod.POST, "/api/leave-request").hasAnyRole("MANAGER", "EMPLOYEE")
                                .requestMatchers(HttpMethod.GET, "/api/leave-request").hasAnyRole("MANAGER", "HR")
                                .requestMatchers(HttpMethod.GET, "/api/leave-request/all").hasAnyRole("MANAGER", "HR")
                                .requestMatchers(HttpMethod.PATCH, "/api/leave-request/review").hasAnyRole("MANAGER", "HR")
                                .requestMatchers(HttpMethod.GET, "/api/leave-request/employee").authenticated()
                                .requestMatchers(HttpMethod.PUT, "/api/leavebalance/*").hasAnyRole("MANAGER", "HR")


                                .anyRequest().authenticated()
                );
        http.addFilterBefore(
                (Filter) jwtFilter, UsernamePasswordAuthenticationFilter.class
        );

        return http.build();
    }
}
