# Manage Vehicle
A distributed application to generate, store, and view vehicle telemetry data.
It uses an event-driven architecture with kafka and is fully containerized using Docker compose.

## Architecture Overview
The application consists of for main components:
1. Producer
    - A nodejs service 
    - Simulate vehicle telemetry data
    - Pushes telemetry events to kafka at an interval

2. Consumer
    - A nodejs service for consuming telemetry data from kafka
    - Stores data into TimescaleDB
    - Updates Redis with the latest vehicle telemetry for fast access

3. Server
    - An express api server
    - Uses prisma as the orm
    - Provides APIs to perform CRUD operations on vehicles, fetch telemetry data
    - Runs migrations to setup tables
    - Seeds vehicle data

4. Client
    - A react application built with Ant Design
    - Allow users to view vehicle telemetry and perform CRUD operations on vehicles

## Tech Stack
- Backend: Express, Prisma
- Frontend: React, Ant Design
- Database: TimescaleDB, Redis
- Streaming: kafka
- Containerization: Docker, Docker Compose and pm2


## Getting Started
**Prerequisites**
- Docker
- Docker Compose
No manual configuration is required

**Run the Application**
From the root of the project run:
```bash
docker compose up -d
```
Once all services are running, access the frontend at:
[http://localhost:3001](http://localhost:3001)

## Configuration
You can customize the application by editing the .env file in the project root.

Configurable Options
- Number of producer processes
- Number of consumer processes
- Database name
- Database user
- Database password
- kafka-related settings

## Notes
- All services run on a shared Docker network
- All data are handle in a single kafka topic