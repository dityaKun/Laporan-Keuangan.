CREATE TABLE IF NOT EXISTS iki_data (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_project VARCHAR(50) NOT NULL,
    kd_project VARCHAR(100) NOT NULL,
    tahun INT NOT NULL,
    kode_iki VARCHAR(50) NOT NULL,
    INDEX idx_kode_iki (kode_iki),
    INDEX idx_id_project (id_project)
);
