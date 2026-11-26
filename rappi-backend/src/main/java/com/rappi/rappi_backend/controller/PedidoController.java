package com.rappi.rappi_backend.controller;

import com.rappi.rappi_backend.dto.PedidoRequest;
import com.rappi.rappi_backend.entity.Pedido;
import com.rappi.rappi_backend.repository.PedidoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/pedidos")
public class PedidoController {

    private final PedidoRepository pedidoRepository;

    public PedidoController(PedidoRepository pedidoRepository) {
        this.pedidoRepository = pedidoRepository;
    }

    @GetMapping
    public List<Pedido> listarPedidos() {
        return pedidoRepository.findAllByOrderByCreadoEnDesc();
    }

    @PostMapping
    public ResponseEntity<?> crearPedido(@RequestBody PedidoRequest request) {
        if (request.getTotal() == null || request.getTotal() <= 0 || request.getResumenItems() == null || request.getResumenItems().isBlank()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("message", "El pedido no tiene productos válidos"));
        }

        Pedido pedido = new Pedido();
        pedido.setUsuarioId(request.getUsuarioId());
        pedido.setUsuarioCorreo(request.getUsuarioCorreo());
        pedido.setDireccion(request.getDireccion() != null && !request.getDireccion().isBlank()
                ? request.getDireccion()
                : "Ate, Lima - Perú");
        pedido.setResumenItems(request.getResumenItems());
        pedido.setSubtotal(request.getSubtotal() != null ? request.getSubtotal() : request.getTotal());
        pedido.setEnvio(request.getEnvio() != null ? request.getEnvio() : 0.0);
        pedido.setTotal(request.getTotal());

        Pedido guardado = pedidoRepository.save(pedido);
        return ResponseEntity.status(HttpStatus.CREATED).body(guardado);
    }
}