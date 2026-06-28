package com.example.Pedidos3.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@CrossOrigin(origins = "*")
public class MensajeController {

    @GetMapping("/mensaje")
    public Map<String, String> getMensaje() {
        return Map.of("mensaje", "Hola desde Backend 3 - Cafetería");
    }
}
