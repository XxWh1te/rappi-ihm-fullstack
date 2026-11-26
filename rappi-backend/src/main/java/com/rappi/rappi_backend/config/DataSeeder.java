package com.rappi.rappi_backend.config;

import com.rappi.rappi_backend.entity.Categoria;
import com.rappi.rappi_backend.entity.Producto;
import com.rappi.rappi_backend.entity.Usuario;
import com.rappi.rappi_backend.repository.CategoriaRepository;
import com.rappi.rappi_backend.repository.ProductoRepository;
import com.rappi.rappi_backend.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner initCatalogData(
            CategoriaRepository categoriaRepository,
            ProductoRepository productoRepository,
            UsuarioRepository usuarioRepository
    ) {
        return args -> {
            if (usuarioRepository.count() == 0) {
                Usuario demoUser = new Usuario(
                        "Rubén Eufracio",
                        "alumno@utp.edu.pe",
                        "123456"
                );
                usuarioRepository.save(demoUser);
            }

            if (categoriaRepository.count() > 0) {
                return;
            }

            Categoria hamburguesas = new Categoria(
                    "Hamburguesas",
                    "Burgers",
                    "Oferta especial de hoy",
                    "Today's special offer",
                    "🍔"
            );
            Categoria pizzas = new Categoria(
                    "Pizzas",
                    "Pizzas",
                    "Artesanales y dúos",
                    "Artisanal & duos",
                    "🍕"
            );
            Categoria sandwiches = new Categoria(
                    "Sándwiches",
                    "Sandwiches",
                    "Al paso y wraps",
                    "Quick bites & wraps",
                    "🥪"
            );
            Categoria frutasVerduras = new Categoria(
                    "Frutas y Verduras",
                    "Fruits & Veggies",
                    "Frescos del día",
                    "Fresh of the day",
                    "🥗"
            );
            Categoria cocinaHogar = new Categoria(
                    "Cocina y Hogar",
                    "Kitchen & Home",
                    "Utensilios y vajilla",
                    "Utensils & tableware",
                    "🍽️"
            );
            Categoria supermercado = new Categoria(
                    "Supermercado",
                    "Supermarket",
                    "Despensa rápida",
                    "Fast pantry",
                    "🛒"
            );

            List<Categoria> savedCats = categoriaRepository.saveAll(
                    List.of(hamburguesas, pizzas, sandwiches, frutasVerduras, cocinaHogar, supermercado)
            );

            Categoria catBurgers = savedCats.get(0);
            Categoria catPizzas = savedCats.get(1);
            Categoria catSuper = savedCats.get(5);

            Producto burgerChampinones = new Producto(
                    "Hamburguesa con champiñones",
                    "Mushroom Burger",
                    "Oferta especial de hoy",
                    "Today's special offer",
                    "Casa Burger",
                    "25-35 min",
                    18.90,
                    4.8,
                    catBurgers
            );

            Producto pizzaPepperoni = new Producto(
                    "Pizza Pepperoni Clásica",
                    "Classic Pepperoni Pizza",
                    "2x1 los jueves",
                    "2x1 on Thursdays",
                    "Don Masa",
                    "30-40 min",
                    29.50,
                    4.7,
                    catPizzas
            );

            Producto packDespensa = new Producto(
                    "Pack Despensa Express",
                    "Express Pantry Pack",
                    "Entrega rápida",
                    "Fast delivery",
                    "Mercado Central",
                    "20-30 min",
                    24.00,
                    4.6,
                    catSuper
            );

            productoRepository.saveAll(List.of(burgerChampinones, pizzaPepperoni, packDespensa));
        };
    }
}