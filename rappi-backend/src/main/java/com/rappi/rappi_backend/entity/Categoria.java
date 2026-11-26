package com.rappi.rappi_backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "categorias")
public class Categoria {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 80)
    private String nombreEs;

    @Column(nullable = false, length = 80)
    private String nombreEn;

    @Column(length = 120)
    private String tagEs;

    @Column(length = 120)
    private String tagEn;

    @Column(length = 20)
    private String badge;

    public Categoria() {
    }

    public Categoria(String nombreEs, String nombreEn, String tagEs, String tagEn, String badge) {
        this.nombreEs = nombreEs;
        this.nombreEn = nombreEn;
        this.tagEs = tagEs;
        this.tagEn = tagEn;
        this.badge = badge;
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

    public String getBadge() {
        return badge;
    }

    public void setBadge(String badge) {
        this.badge = badge;
    }
}