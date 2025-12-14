// Copyright 2025 Shrikara Kaudambady
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import sequelize from '../config/database';
import { Turbine, MeteorologicalStation, Alarm, User } from '../models';

const seed = async () => {
  try {
    await sequelize.sync({ force: true });

    await User.bulkCreate([
      { username: 'admin', password: 'password', role: 'admin' },
      { username: 'operator', password: 'password', role: 'operator' },
    ]);

    await Turbine.bulkCreate([
      { name: 'Turbine 1', latitude: 34.0522, longitude: -118.2437, power_output: 2.5, wind_speed: 12.5, wind_direction: 270, rotor_speed: 15, status: 'active' },
      { name: 'Turbine 2', latitude: 34.0522, longitude: -118.2437, power_output: 2.5, wind_speed: 12.5, wind_direction: 270, rotor_speed: 15, status: 'active' },
      { name: 'Turbine 3', latitude: 34.0522, longitude: -118.2437, power_output: 2.5, wind_speed: 12.5, wind_direction: 270, rotor_speed: 15, status: 'inactive' },
    ]);

    await MeteorologicalStation.bulkCreate([
        { name: 'Met Station 1', latitude: 34.0522, longitude: -118.2437, wind_speed: 12.5, wind_direction: 270, temperature: 25 },
        ]);

    await Alarm.bulkCreate([
        { description: 'High temperature detected', severity: 'high', status: 'active', turbineId: 1 },
        { description: 'Low oil pressure', severity: 'medium', status: 'active', turbineId: 2 },
        ]);

    console.log('Database seeded successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await sequelize.close();
  }
};

seed();
