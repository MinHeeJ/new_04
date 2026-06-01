package com.cms.auth;

import com.cms.common.BusinessException;
import com.cms.common.Result;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final JdbcTemplate jdbcTemplate;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;

    @PostMapping("/login")
    public Result<Map<String, Object>> login(@RequestBody LoginRequest request) {
        Map<String, Object> user = jdbcTemplate.queryForList(
                "SELECT username, password, role FROM cms_user WHERE username = ? AND active = true LIMIT 1",
                request.getUsername()).stream().findFirst().orElse(null);
        if (user == null || !passwordEncoder.matches(request.getPassword(), String.valueOf(user.get("password")))) {
            throw new BusinessException(401, "Invalid username or password");
        }
        String token = jwtTokenProvider.generateToken(request.getUsername());
        return Result.ok(Map.of("token", token, "username", request.getUsername(), "role", user.get("role")));
    }

    @PostMapping("/logout")
    public Result<Void> logout() {
        return Result.ok();
    }

    @Data
    public static class LoginRequest {
        private String username;
        private String password;
    }
}
