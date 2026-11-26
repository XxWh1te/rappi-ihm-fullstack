package com.rappi.rappi_backend.dto;

public class PedidoRequest {
    private Long usuarioId;
    private String usuarioCorreo;
    private String direccion;
    private String resumenItems;
    private Double subtotal;
    private Double envio;
    private Double total;

    public Long getUsuarioId() {
        return usuarioId;
    }

    public void setUsuarioId(Long usuarioId) {
        this.usuarioId = usuarioId;
    }

    public String getUsuarioCorreo() {
        return usuarioCorreo;
    }

    public void setUsuarioCorreo(String usuarioCorreo) {
        this.usuarioCorreo = usuarioCorreo;
    }

    public String getDireccion() {
        return direccion;
    }

    public void setDireccion(String direccion) {
        this.direccion = direccion;
    }

    public String getResumenItems() {
        return resumenItems;
    }

    public void setResumenItems(String resumenItems) {
        this.resumenItems = resumenItems;
    }

    public Double getSubtotal() {
        return subtotal;
    }

    public void setSubtotal(Double subtotal) {
        this.subtotal = subtotal;
    }

    public Double getEnvio() {
        return envio;
    }

    public void setEnvio(Double envio) {
        this.envio = envio;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }
}