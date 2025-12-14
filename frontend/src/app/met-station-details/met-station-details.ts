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
import { ActivatedRoute } from '@angular/router';
import { MetStationService } from '../met-station.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-met-station-details',
  templateUrl: './met-station-details.html',
  styleUrls: ['./met-station-details.css'],
  standalone: true,
  imports: [CommonModule],
})
export class MetStationDetailsComponent implements OnInit {
  station: any;

  constructor(
    private route: ActivatedRoute,
    private metStationService: MetStationService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.metStationService.getMetStation(+id).subscribe((data) => {
        this.station = data;
      });
    }
  }
}