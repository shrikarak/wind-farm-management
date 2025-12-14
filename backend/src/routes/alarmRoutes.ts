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
import { Alarm } from '../models';

const router = Router();

router.get('/', async (req, res) => {
  const alarms = await Alarm.findAll();
  res.json(alarms);
});

router.get('/:id', async (req, res) => {
  const alarm = await Alarm.findByPk(req.params.id);
  res.json(alarm);
});

router.post('/', async (req, res) => {
  const alarm = await Alarm.create(req.body);
  res.json(alarm);
});

router.put('/:id', async (req, res) => {
  const alarm = await Alarm.findByPk(req.params.id);
  if (alarm) {
    await alarm.update(req.body);
    res.json(alarm);
  } else {
    res.status(404).json({ message: 'Alarm not found' });
  }
});

router.delete('/:id', async (req, res) => {
  const alarm = await Alarm.findByPk(req.params.id);
  if (alarm) {
    await alarm.destroy();
    res.json({ message: 'Alarm deleted' });
  } else {
    res.status(404).json({ message: 'Alarm not found' });
  }
});

export default router;
