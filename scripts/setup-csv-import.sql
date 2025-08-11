-- Pastikan sudah USE database yang benar
-- Ganti nama_database_anda dengan nama database Anda

USE nama_database_anda;

-- Tabel untuk import data dari CSV
CREATE TABLE IF NOT EXISTS laporan_data (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tanggal DATE NOT NULL,
    sumber_dana_id INT NOT NULL,
    akun_id INT NOT NULL,
    deskripsi TEXT NOT NULL,
    nilai DECIMAL(15,2) NOT NULL,
    no_iki VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_tanggal (tanggal),
    INDEX idx_no_iki (no_iki)
);

-- Tabel sumber_dana (jika belum ada)
CREATE TABLE IF NOT EXISTS sumber_dana (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_sumber_dana VARCHAR(100) NOT NULL UNIQUE
);

-- Tabel akun (jika belum ada)
CREATE TABLE IF NOT EXISTS akun (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama_akun VARCHAR(100) NOT NULL UNIQUE
);

-- Contoh data untuk testing
INSERT IGNORE INTO sumber_dana (nama_sumber_dana) VALUES 
('Dana Operasional'),
('Dana Investasi'),
('Dana Cadangan');

INSERT IGNORE INTO akun (nama_akun) VALUES 
('Pembelian Barang'),
('Biaya Transportasi'),
('Biaya Kantor'),
('Biaya Marketing');

-- Query untuk melihat struktur tabel
DESCRIBE laporan_data;

-- Query untuk test import CSV
SELECT * FROM sumber_dana;
SELECT * FROM akun;
