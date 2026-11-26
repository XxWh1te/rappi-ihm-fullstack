package com.rappi.rappi_backend.service;

import com.rappi.rappi_backend.entity.Categoria;
import com.rappi.rappi_backend.entity.Producto;
import com.rappi.rappi_backend.repository.CategoriaRepository;
import com.rappi.rappi_backend.repository.ProductoRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CatalogoService {

    private final CategoriaRepository categoriaRepository;
    private final ProductoRepository productoRepository;

    public CatalogoService(CategoriaRepository categoriaRepository, ProductoRepository productoRepository) {
        this.categoriaRepository = categoriaRepository;
        this.productoRepository = productoRepository;
    }

    public List<Categoria> listarCategorias() {
        return categoriaRepository.findAll();
    }

    public List<Producto> listarProductos(Long categoriaId) {
        if (categoriaId != null) {
            return productoRepository.findByCategoriaId(categoriaId);
        }
        return productoRepository.findAll();
    }
}