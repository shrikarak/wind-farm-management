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
import { TurbineService } from '../turbine.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-turbine-details',
  templateUrl: './turbine-details.html',
  styleUrls: ['./turbine-details.css'],
  standalone: true,
  imports: [CommonModule]
})
export class TurbineDetailsComponent implements OnInit {
  turbine: any;

  constructor(
    private route: ActivatedRoute,
    private turbineService: TurbineService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.turbineService.getTurbine(+id).subscribe((data) => {
        this.turbine = data;
      });
    }
  }
}