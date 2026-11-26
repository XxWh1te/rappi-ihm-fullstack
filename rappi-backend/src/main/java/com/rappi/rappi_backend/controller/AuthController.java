package com.rappi.rappi_backend.controller;

import com.rappi.rappi_backend.dto.LoginRequest;
import com.rappi.rappi_backend.dto.UsuarioResponse;
import com.rappi.rappi_backend.entity.Usuario;
import com.rappi.rappi_backend.repository.UsuarioRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final UsuarioRepository usuarioRepository;

    public AuthController(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        if (request.getCorreo() == null || request.getPassword() == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "Ingresa correo y contraseña"));
        }

        Optional<Usuario> usuarioOpt = usuarioRepository.findByCorreo(request.getCorreo().trim());

        if (usuarioOpt.isEmpty() || !usuarioOpt.get().getPassword().equals(request.getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("message", "Correo o contraseña incorrectos"));
        }

        Usuario u = usuarioOpt.get();
        return ResponseEntity.ok(new UsuarioResponse(u.getId(), u.getNombre(), u.getCorreo()));
    }
}