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

import { Routes } from '@angular/router';
import { DashboardComponent } from './dashboard/dashboard';
import { TurbineListComponent } from './turbine-list/turbine-list';
import { TurbineDetailsComponent } from './turbine-details/turbine-details';
import { MetStationListComponent } from './met-station-list/met-station-list';
import { MetStationDetailsComponent } from './met-station-details/met-station-details';
import { AlarmListComponent } from './alarm-list/alarm-list';
import { UserListComponent } from './user-list/user-list';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'turbines', component: TurbineListComponent },
  { path: 'turbines/:id', component: TurbineDetailsComponent },
  { path: 'met-stations', component: MetStationListComponent },
  { path: 'met-stations/:id', component: MetStationDetailsComponent },
  { path: 'alarms', component: AlarmListComponent },
  { path: 'users', component: UserListComponent },
];
