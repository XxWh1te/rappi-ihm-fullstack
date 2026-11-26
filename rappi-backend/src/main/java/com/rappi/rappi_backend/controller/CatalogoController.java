package com.rappi.rappi_backend.controller;

import com.rappi.rappi_backend.entity.Categoria;
import com.rappi.rappi_backend.entity.Producto;
import com.rappi.rappi_backend.service.CatalogoService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CatalogoController {

    private final CatalogoService catalogoService;

    public CatalogoController(CatalogoService catalogoService) {
        this.catalogoService = catalogoService;
    }

    @GetMapping("/categorias")
    public List<Categoria> obtenerCategorias() {
        return catalogoService.listarCategorias();
    }

    @GetMapping("/productos")
    public List<Producto> obtenerProductos(@RequestParam(required = false) Long categoriaId) {
        return catalogoService.listarProductos(categoriaId);
    }
}