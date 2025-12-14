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

import { DataTypes, Model } from 'sequelize';
import sequelize from '../config/database';

class Turbine extends Model {
  public id!: number;
  public name!: string;
  public latitude!: number;
  public longitude!: number;
  public power_output!: number;
  public wind_speed!: number;
  public wind_direction!: number;
  public rotor_speed!: number;
  public status!: string;
}

Turbine.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    latitude: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    longitude: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    power_output: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    wind_speed: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    wind_direction: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    rotor_speed: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: 'turbines',
  }
);

export default Turbine;
