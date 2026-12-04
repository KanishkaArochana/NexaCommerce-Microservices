package com.nexacommerce.api_gateway.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletRequestWrapper;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.Instant;
import java.util.*;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private static final Logger log = LoggerFactory.getLogger(JwtAuthenticationFilter.class);
    private static final String BEARER_PREFIX = "Bearer ";

    private final JwtUtil jwtUtil;

    public JwtAuthenticationFilter(JwtUtil jwtUtil) {
        this.jwtUtil = jwtUtil;
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        String path = request.getRequestURI();
        String method = request.getMethod();

        // 1. Allow public endpoints without JWT validation
        if (isPublicEndpoint(path, method)) {
            filterChain.doFilter(request, response);
            return;
        }

        // 2. Extract Bearer token from Authorization header
        String authHeader = request.getHeader(HttpHeaders.AUTHORIZATION);
        if (authHeader == null || !authHeader.startsWith(BEARER_PREFIX)) {
            log.warn("Missing or malformed Authorization header for {} {}", method, path);
            writeUnauthorizedResponse(response, path, "Missing or invalid Authorization header");
            return;
        }

        String token = authHeader.substring(BEARER_PREFIX.length()).trim();
        if (token.isEmpty()) {
            writeUnauthorizedResponse(response, path, "Empty JWT token");
            return;
        }

        // 3. Validate token and propagate verified user headers downstream
        try {
            Claims claims = jwtUtil.validateAndExtractClaims(token);
            String email = claims.getSubject();
            Object userIdObj = claims.get("userId");
            Object roleObj = claims.get("role");

            Map<String, String> injectedHeaders = new HashMap<>();
            if (userIdObj != null) {
                injectedHeaders.put("X-User-Id", String.valueOf(userIdObj));
            }
            if (email != null) {
                injectedHeaders.put("X-User-Email", email);
            }
            if (roleObj != null) {
                injectedHeaders.put("X-User-Role", String.valueOf(roleObj));
            }

            HttpServletRequest wrappedRequest = new UserContextHeaderRequestWrapper(request, injectedHeaders);
            filterChain.doFilter(wrappedRequest, response);

        } catch (JwtException | IllegalArgumentException ex) {
            log.warn("JWT validation failed for {} {}: {}", method, path, ex.getMessage());
            writeUnauthorizedResponse(response, path, "Invalid or expired JWT token");
        }
    }

    private boolean isPublicEndpoint(String path, String method) {
        if (HttpMethod.OPTIONS.matches(method)) {
            return true;
        }
        if (path.startsWith("/actuator")) {
            return true;
        }
        if (HttpMethod.POST.matches(method) &&
                (path.equals("/api/v1/users/login") || path.equals("/api/v1/users/register"))) {
            return true;
        }
        return HttpMethod.GET.matches(method) && path.startsWith("/api/v1/products");
    }

    private void writeUnauthorizedResponse(HttpServletResponse response, String path, String message)
            throws IOException {
        response.setStatus(HttpStatus.UNAUTHORIZED.value());
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        String body = String.format(
                "{\"timestamp\":\"%s\",\"status\":401,\"error\":\"Unauthorized\",\"message\":\"%s\",\"path\":\"%s\"}",
                Instant.now().toString(),
                escapeJson(message),
                escapeJson(path)
        );
        response.getWriter().write(body);
    }

    private String escapeJson(String value) {
        return value == null ? "" : value.replace("\\", "\\\\").replace("\"", "\\\"");
    }

    private static class UserContextHeaderRequestWrapper extends HttpServletRequestWrapper {

        private final Map<String, String> customHeaders = new TreeMap<>(String.CASE_INSENSITIVE_ORDER);

        UserContextHeaderRequestWrapper(HttpServletRequest request, Map<String, String> headers) {
            super(request);
            this.customHeaders.putAll(headers);
        }

        @Override
        public String getHeader(String name) {
            if (customHeaders.containsKey(name)) {
                return customHeaders.get(name);
            }
            return super.getHeader(name);
        }

        @Override
        public Enumeration<String> getHeaders(String name) {
            if (customHeaders.containsKey(name)) {
                return Collections.enumeration(List.of(customHeaders.get(name)));
            }
            return super.getHeaders(name);
        }

        @Override
        public Enumeration<String> getHeaderNames() {
            Set<String> names = new LinkedHashSet<>(customHeaders.keySet());
            Enumeration<String> original = super.getHeaderNames();
            while (original.hasMoreElements()) {
                String name = original.nextElement();
                if (!customHeaders.containsKey(name)) {
                    names.add(name);
                }
            }
            return Collections.enumeration(names);
        }
    }
}