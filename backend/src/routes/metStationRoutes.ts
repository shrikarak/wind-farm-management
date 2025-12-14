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

import { Router } from 'express';
import { MeteorologicalStation } from '../models';

const router = Router();

router.get('/', async (req, res) => {
  const stations = await MeteorologicalStation.findAll();
  res.json(stations);
});

router.get('/:id', async (req, res) => {
  const station = await MeteorologicalStation.findByPk(req.params.id);
  res.json(station);
});

router.post('/', async (req, res) => {
  const station = await MeteorologicalStation.create(req.body);
  res.json(station);
});

router.put('/:id', async (req, res) => {
  const station = await MeteorologicalStation.findByPk(req.params.id);
  if (station) {
    await station.update(req.body);
    res.json(station);
  } else {
    res.status(404).json({ message: 'Meteorological station not found' });
  }
});

router.delete('/:id', async (req, res) => {
  const station = await MeteorologicalStation.findByPk(req.params.id);
  if (station) {
    await station.destroy();
    res.json({ message: 'Meteorological station deleted' });
  } else {
    res.status(404).json({ message: 'Meteorological station not found' });
  }
});

export default router;
