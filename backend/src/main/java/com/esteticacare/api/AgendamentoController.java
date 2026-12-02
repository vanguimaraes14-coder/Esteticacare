package com.esteticacare.api;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/agendamentos")
@CrossOrigin(origins = "*")
public class AgendamentoController {

    private List<Map<String, Object>> agendamentos = new ArrayList<>();

    @PostMapping
    public Map<String, Object> criar(@RequestBody Map<String, Object> dados) {
        dados.put("id", agendamentos.size() + 1);
        agendamentos.add(dados);
        System.out.println("Novo agendamento: " + dados);
        Map<String, Object> resposta = new HashMap<>();
        resposta.put("ok", true);
        resposta.put("mensagem", "Agendamento salvo com sucesso!");
        return resposta;
    }

    @GetMapping
    public List<Map<String, Object>> listar() {
        return agendamentos;
    }
}
