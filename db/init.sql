CREATE EXTENSION IF NOT EXISTS timescaledb;

CREATE TABLE IF NOT EXISTS vehicle_telemetry (
    vehicle_id INT NOT NULL,
    timestamp TIMESTAMPTZ NOT NULL,
    speed DOUBLE PRECISION,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    temperature DOUBLE PRECISION
);

SELECT create_hypertable('vehicle_telemetry', 'timestamp', if_not_exists => TRUE);

CREATE INDEX IF NOT EXISTS idx_vehicle_time ON vehicle_telemetry(vehicle_id, timestamp DESC);