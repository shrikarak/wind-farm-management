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

import { Component, OnInit } from '@angular/core';
import { MetStationService } from '../met-station.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-met-station-list',
  templateUrl: './met-station-list.html',
  styleUrls: ['./met-station-list.css'],
  standalone: true,
  imports: [CommonModule, RouterModule],
})
export class MetStationListComponent implements OnInit {
  stations: any[] = [];

  constructor(private metStationService: MetStationService) {}

  ngOnInit(): void {
    this.metStationService.getMetStations().subscribe((data) => {
      this.stations = data;
    });
  }
}