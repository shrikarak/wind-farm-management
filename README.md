# Wind Farm Management

This is a full-stack web application for monitoring and managing a wind farm.

## Functionalities

- **Real-time Data Collection:** The system collects real-time data from all wind turbines and meteorological stations.
- **Centralized Dashboard:** A comprehensive, user-friendly dashboard that gives a central overview of the entire wind farm's status and key performance indicators (KPIs).
- **Historical Data Logging:** All operational and event data is stored in a robust database for historical analysis and long-term trend evaluation.
- **Performance Metrics Tracking:** The application calculates and displays crucial metrics such as capacity factor, availability, efficiency, and power curves.
- **Remote Monitoring and Control:** Allows authorized operators to remotely monitor turbine status.
- **Alarm and Event Management:** A robust alarm system to notify operators of abnormal situations, equipment faults, or critical events in real time.
- **Multi-User Access:** Supports simultaneous access for various stakeholders (operators, technicians, managers, investors) with different levels of access control.

## Deployment Guide

### Backend

1.  Navigate to the `backend` directory.
2.  Create a `.env` file with the following content:
    ```
    DB_NAME=wind_farm_db
    DB_USER=postgres
    DB_PASSWORD=password
    DB_HOST=localhost
    ```
3.  Install the dependencies: `npm install`
4.  Run the seed script to populate the database: `npm run seed`
5.  Start the server: `npm start`

### Frontend

1.  Navigate to the `frontend` directory.
2.  Install the dependencies: `npm install`
3.  Start the development server: `ng serve`
4.  Open your browser and navigate to `http://localhost:4200`.

## Copyright

Copyright 2025 Shrikara Kaudambady

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
