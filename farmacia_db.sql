-- =====================================================
-- Script SQL - Sistema de Farmacia
-- Progra Comercial 2026
-- Base de datos: farmacia_progra_comercial
-- =====================================================

CREATE DATABASE IF NOT EXISTS farmacia_progra_comercial;
USE farmacia_progra_comercial;

-- =====================================================
-- 1. presentacion
-- =====================================================
CREATE TABLE presentacion (
  id_presentacion INT AUTO_INCREMENT PRIMARY KEY,
  nombre_presentacion VARCHAR(100) NOT NULL,
  estado_presentacion TINYINT(1) DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================================
-- 2. casa_medica
-- =====================================================
CREATE TABLE casa_medica (
  id_casa_medica INT AUTO_INCREMENT PRIMARY KEY,
  nombre_casa_medica VARCHAR(150) NOT NULL,
  estado_casa_medica TINYINT(1) DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================================
-- 3. roles
-- =====================================================
CREATE TABLE roles (
  id_rol INT AUTO_INCREMENT PRIMARY KEY,
  nombre_rol VARCHAR(50) NOT NULL,
  estado_rol TINYINT(1) DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================================
-- 4. cliente
-- =====================================================
CREATE TABLE cliente (
  id_cliente INT AUTO_INCREMENT PRIMARY KEY,
  nombre_cliente VARCHAR(150) NOT NULL,
  ni_cliente VARCHAR(50),
  estado_cliente TINYINT(1) DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================================
-- 5. metodos_pago
-- =====================================================
CREATE TABLE metodos_pago (
  id_metodo_pago INT AUTO_INCREMENT PRIMARY KEY,
  nombre_metodo_pago VARCHAR(100) NOT NULL,
  cuenta_metodo_pago VARCHAR(100),
  estado_metodo_pago TINYINT(1) DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =====================================================
-- 6. proveedor (FK: id_casa_medica)
-- =====================================================
CREATE TABLE proveedor (
  id_proveedor INT AUTO_INCREMENT PRIMARY KEY,
  nombre_proveedor VARCHAR(150) NOT NULL,
  estado_proveedor TINYINT(1) DEFAULT 1,
  telefono_proveedor VARCHAR(20),
  direccion_proveedor VARCHAR(255),
  correo_proveedor VARCHAR(100),
  id_casa_medica INT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_casa_medica) REFERENCES casa_medica(id_casa_medica)
);

-- =====================================================
-- 7. medicamento (FK: id_presentacion)
-- =====================================================
CREATE TABLE medicamento (
  id_medicamento INT AUTO_INCREMENT PRIMARY KEY,
  codigo_barras_medicamento VARCHAR(100),
  nombre_medicamento VARCHAR(200) NOT NULL,
  cantidad_por_paquete INT DEFAULT 1,
  precio_mayorista DECIMAL(10,2) DEFAULT 0.00,
  precio_minimo DECIMAL(10,2) DEFAULT 0.00,
  precio_venta DECIMAL(10,2) DEFAULT 0.00,
  componente_activo VARCHAR(200),
  estado_medicamento TINYINT(1) DEFAULT 1,
  venta_libre TINYINT(1) DEFAULT 1,
  existencia_total_medicamento INT DEFAULT 0,
  id_presentacion INT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_presentacion) REFERENCES presentacion(id_presentacion)
);

-- =====================================================
-- 8. lote (FK: id_medicamento)
-- =====================================================
CREATE TABLE lote (
  id_lote INT AUTO_INCREMENT PRIMARY KEY,
  fecha_vencimiento DATE,
  fecha_produccion DATE,
  precio_lote DECIMAL(10,2) DEFAULT 0.00,
  estado_lote TINYINT(1) DEFAULT 1,
  existencia_lote INT DEFAULT 0,
  id_medicamento INT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_medicamento) REFERENCES medicamento(id_medicamento)
);

-- =====================================================
-- 9. usuarios (FK: id_rol)
-- =====================================================
CREATE TABLE usuarios (
  id_usuario INT AUTO_INCREMENT PRIMARY KEY,
  usuario VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  nombre_usuario VARCHAR(150) NOT NULL,
  correo_usuario VARCHAR(100),
  estado_usuario TINYINT(1) DEFAULT 1,
  dpi_usuario VARCHAR(20),
  id_rol INT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_rol) REFERENCES roles(id_rol)
);

-- =====================================================
-- 10. compras (FK: id_proveedor)
-- =====================================================
CREATE TABLE compras (
  id_compra INT AUTO_INCREMENT PRIMARY KEY,
  fecha_compra DATETIME DEFAULT CURRENT_TIMESTAMP,
  total_compra DECIMAL(10,2) DEFAULT 0.00,
  estado_compra TINYINT(1) DEFAULT 1,
  id_proveedor INT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_proveedor) REFERENCES proveedor(id_proveedor)
);

-- =====================================================
-- 11. detalle_compra (FK: id_compra, id_medicamento)
-- =====================================================
CREATE TABLE detalle_compra (
  id_detalle_compra INT AUTO_INCREMENT PRIMARY KEY,
  id_compra INT,
  id_medicamento INT,
  cantidad_compra INT DEFAULT 0,
  subtotal_compra DECIMAL(10,2) DEFAULT 0.00,
  estado_compra TINYINT(1) DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_compra) REFERENCES compras(id_compra),
  FOREIGN KEY (id_medicamento) REFERENCES medicamento(id_medicamento)
);

-- =====================================================
-- 12. venta (FK: id_usuario, id_cliente)
-- =====================================================
CREATE TABLE venta (
  id_venta INT AUTO_INCREMENT PRIMARY KEY,
  fecha_venta DATETIME DEFAULT CURRENT_TIMESTAMP,
  estado_venta TINYINT(1) DEFAULT 1,
  total_venta DECIMAL(10,2) DEFAULT 0.00,
  id_usuario INT,
  id_cliente INT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario),
  FOREIGN KEY (id_cliente) REFERENCES cliente(id_cliente)
);

-- =====================================================
-- 13. detalle_venta (FK: id_venta, id_medicamento)
-- =====================================================
CREATE TABLE detalle_venta (
  id_detalle_venta INT AUTO_INCREMENT PRIMARY KEY,
  cantidad_detalle_venta INT DEFAULT 0,
  subtotal_detalle_venta DECIMAL(10,2) DEFAULT 0.00,
  estado_detalle_venta TINYINT(1) DEFAULT 1,
  id_medicamento INT,
  id_venta INT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_venta) REFERENCES venta(id_venta),
  FOREIGN KEY (id_medicamento) REFERENCES medicamento(id_medicamento)
);

-- =====================================================
-- 14. detalle_metodos_pago (FK: id_venta, id_metodo_pago)
-- =====================================================
CREATE TABLE detalle_metodos_pago (
  id_detalle_metodos_pago INT AUTO_INCREMENT PRIMARY KEY,
  cantidad_detalle_metodos_pago DECIMAL(10,2) DEFAULT 0.00,
  estado_detalle_metodos_pago TINYINT(1) DEFAULT 1,
  id_venta INT,
  id_metodo_pago INT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (id_venta) REFERENCES venta(id_venta),
  FOREIGN KEY (id_metodo_pago) REFERENCES metodos_pago(id_metodo_pago)
);

-- =====================================================
-- DATOS INICIALES (SEED DATA)
-- =====================================================

-- Roles
INSERT INTO roles (nombre_rol) VALUES
  ('Administrador'),
  ('Vendedor');

-- Métodos de pago
INSERT INTO metodos_pago (nombre_metodo_pago) VALUES
  ('Efectivo'),
  ('Tarjeta de Crédito'),
  ('Tarjeta de Débito'),
  ('Transferencia');

-- Presentaciones
INSERT INTO presentacion (nombre_presentacion) VALUES
  ('Tableta'),
  ('Jarabe'),
  ('Inyectable'),
  ('Cápsula'),
  ('Crema'),
  ('Gotas'),
  ('Suspensión'),
  ('Supositorio');

-- Cliente por defecto
INSERT INTO cliente (nombre_cliente, ni_cliente) VALUES
  ('Consumidor Final', 'CF');
