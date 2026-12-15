// differences.js — the catalogue of scenes and every difference that can hide
// in them. Each play shuffles a scene's candidate differences (seeded, so a
// replay differs) and deals out the scene's find-count: later scenes hide
// subtler changes against a shorter clock.

import { seededRandom } from './paint-kit.js';
import { paintMarketMorning, paintHarborDusk, paintForestCamp } from './scenes.js';
import { paintClockWorkshop, paintLanternRow, paintGardenTea } from './scenes-more.js';

function diff(id, x, y, radius, label) {
  return { id, x, y, radius, label };
}

export const SCENES = [
  {
    id: 'market', name: 'Market Morning', place: 'Plum Square', grade: 'Gentle',
    findCount: 7, timeLimit: 240, accent: '#e4572e', paint: paintMarketMorning,
    blurb: 'Awnings, plums and one very smug cat.',
    differences: [
      diff('awning-stripe', 140, 210, 46, 'The market awning changed its stripes'),
      diff('fruit-sign', 303, 252, 46, 'The fruit sign was repainted'),
      diff('missing-lantern', 478, 162, 38, 'A hanging lantern went missing'),
      diff('market-cat', 508, 444, 44, 'The crate cat slipped away'),
      diff('apple-crate', 111, 436, 46, 'The apples turned green'),
      diff('tower-clock', 265, 138, 38, 'The tower clock tells a different time'),
      diff('tower-flag', 274, 26, 32, 'The tower flag flipped sides'),
      diff('roof-bird', 428, 108, 34, 'A roof gull flew off'),
    ],
  },
  {
    id: 'harbor', name: 'Harbor at Dusk', place: 'Gullwater Pier', grade: 'Easy',
    findCount: 7, timeLimit: 215, accent: '#2e7d8c', paint: paintHarborDusk,
    blurb: 'One lighthouse, two boats, dusk coming down.',
    differences: [
      diff('lighthouse-stripe', 517, 330, 46, 'The lighthouse was repainted'),
      diff('sail-emblem', 232, 316, 44, 'The sail emblem changed shape'),
      diff('missing-gull', 356, 82, 36, 'A gull left the sky'),
      diff('buoy-color', 398, 430, 40, 'The buoy changed colour'),
      diff('fish-sign', 392, 496, 46, 'The fish sign advertises something else'),
      diff('moon-flip', 528, 58, 36, 'The crescent moon flipped'),
      diff('extra-barrel', 281, 480, 42, 'A barrel rolled away'),
      diff('cabin-window', 281, 381, 32, 'A cabin window went dark'),
      diff('pier-cat', 292, 502, 40, 'The pier cat is gone'),
    ],
  },
  {
    id: 'forest', name: 'Forest Camp', place: 'Pine Hollow', grade: 'Medium',
    findCount: 6, timeLimit: 200, accent: '#3f7d4e', paint: paintForestCamp,
    blurb: 'Fireflies, an owl, and cocoa by the fire.',
    differences: [
      diff('tent-color', 150, 408, 56, 'The tent changed colour'),
      diff('camp-owl', 486, 216, 42, 'The owl left its branch'),
      diff('mushroom-cap', 524, 494, 38, 'A mushroom cap turned teal'),
      diff('camp-sign', 150, 486, 46, 'The trail sign was swapped'),
      diff('camp-mug', 342, 489, 34, 'The cocoa mug changed colour'),
      diff('camp-lantern', 318, 446, 38, 'The lantern went out'),
      diff('firefly-jar', 237, 506, 38, 'The firefly jar vanished'),
      diff('tent-door', 196, 410, 46, 'The tent door opened'),
      diff('camp-moon', 508, 70, 38, 'The moon turned around'),
    ],
  },
  {
    id: 'workshop', name: 'The Clock Workshop', place: 'Ticktock Lane', grade: 'Medium',
    findCount: 7, timeLimit: 195, accent: '#c9962e', paint: paintClockWorkshop,
    blurb: 'Gears, jars and a clock that will not sit still.',
    differences: [
      diff('workshop-clock', 330, 128, 54, 'The great clock shows another hour'),
      diff('book-spine', 136, 210, 36, 'A book spine turned red'),
      diff('tick-sign', 330, 292, 46, 'Tick became tock'),
      diff('gear-color', 162, 348, 38, 'A wall gear changed metal'),
      diff('missing-gear', 62, 386, 36, 'A small gear is missing'),
      diff('lamp-shade', 484, 312, 42, 'The desk lamp shade changed colour'),
      diff('brass-key', 241, 216, 38, 'The brass key left its hook'),
      diff('window-bird', 452, 118, 34, 'The window bird flew away'),
      diff('workshop-cat', 492, 492, 44, 'The workshop cat woke and left'),
    ],
  },
  {
    id: 'garden', name: 'Garden Tea Party', place: 'Rosehip Garden', grade: 'Tricky',
    findCount: 7, timeLimit: 185, accent: '#c94f7c', paint: paintGardenTea,
    blurb: 'Tea, cake, sunflowers and one wandering hat.',
    differences: [
      diff('teapot-color', 262, 398, 46, 'The teapot changed colour'),
      diff('missing-cup', 368, 416, 36, 'A teacup was cleared away'),
      diff('butterfly-color', 210, 190, 54, 'A butterfly changed its wings'),
      diff('birdhouse-roof', 500, 258, 46, 'The birdhouse roof was repainted'),
      diff('sunflower-head', 238, 348, 42, 'A sunflower lost its head'),
      diff('garden-sign', 500, 492, 48, 'The flower sign was swapped'),
      diff('watering-can', 110, 490, 46, 'The watering can changed colour'),
      diff('garden-hat', 150, 410, 42, 'The sun hat left the chair'),
      diff('tree-apple', 128, 288, 36, 'An apple fell from the tree'),
    ],
  },
  {
    id: 'lantern-row', name: 'Lantern Row', place: 'Noodle Street', grade: 'Expert',
    findCount: 8, timeLimit: 175, accent: '#7b5ea7', paint: paintLanternRow,
    blurb: 'Steam, lanterns and a bicycle full of flowers.',
    differences: [
      diff('noodle-sign', 241, 300, 50, 'The noodle shop changed its menu'),
      diff('dark-window', 201, 198, 38, 'A lit window went dark'),
      diff('street-lantern', 452, 140, 40, 'A street lantern went missing'),
      diff('poster-art', 61, 362, 42, 'The poster art changed'),
      diff('bike-flowers', 387, 442, 40, 'The bicycle basket lost its flowers'),
      diff('umbrella-color', 196, 398, 46, 'The umbrella changed colour'),
      diff('street-awning', 241, 342, 48, 'The shop awning changed stripes'),
      diff('lamp-glow', 472, 326, 40, 'A street lamp glows blue'),
      diff('street-cat', 86, 492, 42, 'The street cat slipped away'),
    ],
  },
];

export function sceneById(id) {
  return SCENES.find((scene) => scene.id === id) || SCENES[0];
}

// Deal a fresh set of differences for one play of a scene. The seed shuffles
// which candidates hide this time, so replaying a scene is a new hunt.
export function chooseDifferences(scene, seed) {
  const rand = seededRandom(seed);
  const pool = [...scene.differences];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, scene.findCount);
}

// The nearest unfound difference within clicking reach of a panel point,
// or null when the click missed everything (a wrong guess).
export function differenceAtPoint(active, foundIds, x, y) {
  let best = null;
  let bestDistance = Infinity;
  for (const candidate of active) {
    if (foundIds.has(candidate.id)) continue;
    const distance = Math.hypot(candidate.x - x, candidate.y - y);
    if (distance <= candidate.radius && distance < bestDistance) {
      best = candidate;
      bestDistance = distance;
    }
  }
  return best;
}

export function alreadyFoundAtPoint(active, foundIds, x, y) {
  return active.some((candidate) => foundIds.has(candidate.id)
    && Math.hypot(candidate.x - x, candidate.y - y) <= candidate.radius);
}
