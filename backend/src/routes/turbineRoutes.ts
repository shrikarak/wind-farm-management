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
import { Turbine } from '../models';

const router = Router();

router.get('/', async (req, res) => {
  const turbines = await Turbine.findAll();
  res.json(turbines);
});

router.get('/:id', async (req, res) => {
  const turbine = await Turbine.findByPk(req.params.id);
  res.json(turbine);
});

router.post('/', async (req, res) => {
  const turbine = await Turbine.create(req.body);
  res.json(turbine);
});

router.put('/:id', async (req, res) => {
  const turbine = await Turbine.findByPk(req.params.id);
  if (turbine) {
    await turbine.update(req.body);
    res.json(turbine);
  } else {
    res.status(404).json({ message: 'Turbine not found' });
  }
});

router.delete('/:id', async (req, res) => {
  const turbine = await Turbine.findByPk(req.params.id);
  if (turbine) {
    await turbine.destroy();
    res.json({ message: 'Turbine deleted' });
  } else {
    res.status(404).json({ message: 'Turbine not found' });
  }
});

export default router;
