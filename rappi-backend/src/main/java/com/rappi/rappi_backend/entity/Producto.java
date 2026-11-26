package com.rappi.rappi_backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "productos")
public class Producto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 120)
    private String nombreEs;

    @Column(nullable = false, length = 120)
    private String nombreEn;

    @Column(length = 100)
    private String tagEs;

    @Column(length = 100)
    private String tagEn;

    @Column(nullable = false, length = 100)
    private String tienda;

    @Column(length = 40)
    private String tiempoEntrega;

    @Column(nullable = false)
    private Double precio;

    @Column(nullable = false)
    private Double calificacion;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "categoria_id")
    private Categoria categoria;

    public Producto() {
    }

    public Producto(
            String nombreEs,
            String nombreEn,
            String tagEs,
            String tagEn,
            String tienda,
            String tiempoEntrega,
            Double precio,
            Double calificacion,
            Categoria categoria
    ) {
        this.nombreEs = nombreEs;
        this.nombreEn = nombreEn;
        this.tagEs = tagEs;
        this.tagEn = tagEn;
        this.tienda = tienda;
        this.tiempoEntrega = tiempoEntrega;
        this.precio = precio;
        this.calificacion = calificacion;
        this.categoria = categoria;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNombreEs() {
        return nombreEs;
    }

    public void setNombreEs(String nombreEs) {
        this.nombreEs = nombreEs;
    }

    public String getNombreEn() {
        return nombreEn;
    }

    public void setNombreEn(String nombreEn) {
        this.nombreEn = nombreEn;
    }

    public String getTagEs() {
        return tagEs;
    }

    public void setTagEs(String tagEs) {
        this.tagEs = tagEs;
    }

    public String getTagEn() {
        return tagEn;
    }

    public void setTagEn(String tagEn) {
        this.tagEn = tagEn;
    }

    public String getTienda() {
        return tienda;
    }

    public void setTienda(String tienda) {
        this.tienda = tienda;
    }

    public String getTiempoEntrega() {
        return tiempoEntrega;
    }

    public void setTiempoEntrega(String tiempoEntrega) {
        this.tiempoEntrega = tiempoEntrega;
    }

    public Double getPrecio() {
        return precio;
    }

    public void setPrecio(Double precio) {
        this.precio = precio;
    }

    public Double getCalificacion() {
        return calificacion;
    }

    public void setCalificacion(Double calificacion) {
        this.calificacion = calificacion;
    }

    public Categoria getCategoria() {
        return categoria;
    }

    public void setCategoria(Categoria categoria) {
        this.categoria = categoria;
    }
}