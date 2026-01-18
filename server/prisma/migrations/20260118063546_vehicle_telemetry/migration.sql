-- Enable TimescaleDB
CREATE EXTENSION IF NOT EXISTS timescaledb;

-- Create table
CREATE TABLE IF NOT EXISTS vehicle_telemetry (
    vehicle_id INT NOT NULL,
    timestamp TIMESTAMPTZ NOT NULL,
    speed DOUBLE PRECISION NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    temperature DOUBLE PRECISION NOT NULL,
    PRIMARY KEY (vehicle_id, timestamp)
);

-- Convert to hypertable
SELECT create_hypertable(
    'vehicle_telemetry',
    'timestamp',
    if_not_exists => TRUE
);

-- Index for fast lookups
CREATE INDEX IF NOT EXISTS idx_vehicle_time
ON vehicle_telemetry (vehicle_id, timestamp DESC);
