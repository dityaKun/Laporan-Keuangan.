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
    FOREIGN KEY (sumber_dana_id) REFERENCES sumber_dana(id),
    FOREIGN KEY (akun_id) REFERENCES akun(id),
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
INSERT INTO sumber_dana (nama_sumber_dana) VALUES 
('Dana Operasional'),
('Dana Investasi'),
('Dana Cadangan');

INSERT INTO akun (nama_akun) VALUES 
('Pembelian Barang'),
('Biaya Transportasi'),
('Biaya Kantor'),
('Biaya Marketing');
