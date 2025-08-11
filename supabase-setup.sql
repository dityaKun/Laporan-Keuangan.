-- Create laporan table (adapted from MySQL to PostgreSQL)
CREATE TABLE IF NOT EXISTS laporan (
    id SERIAL PRIMARY KEY,
    tanggal DATE NOT NULL,
    kode_rekening VARCHAR(50) NOT NULL,
    uraian TEXT NOT NULL,
    penerimaan DECIMAL(15,2) DEFAULT 0,
    pengeluaran DECIMAL(15,2) DEFAULT 0,
    saldo DECIMAL(15,2) DEFAULT 0,
    keterangan TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create iki table
CREATE TABLE IF NOT EXISTS iki (
    id SERIAL PRIMARY KEY,
    kode VARCHAR(50) UNIQUE NOT NULL,
    uraian TEXT NOT NULL,
    kelompok VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create csv_import table
CREATE TABLE IF NOT EXISTS csv_import (
    id SERIAL PRIMARY KEY,
    filename VARCHAR(255) NOT NULL,
    data JSONB NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_laporan_tanggal ON laporan(tanggal);
CREATE INDEX IF NOT EXISTS idx_laporan_kode_rekening ON laporan(kode_rekening);
CREATE INDEX IF NOT EXISTS idx_iki_kode ON iki(kode);

-- Create function to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for laporan table
CREATE TRIGGER update_laporan_updated_at 
    BEFORE UPDATE ON laporan 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();
