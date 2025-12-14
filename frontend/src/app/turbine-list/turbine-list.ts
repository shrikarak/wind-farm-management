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
import { TurbineService } from '../turbine.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-turbine-list',
  templateUrl: './turbine-list.html',
  styleUrls: ['./turbine-list.css'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class TurbineListComponent implements OnInit {
  turbines: any[] = [];

  constructor(private turbineService: TurbineService) {}

  ngOnInit(): void {
    this.turbineService.getTurbines().subscribe((data) => {
      this.turbines = data;
    });
  }
}