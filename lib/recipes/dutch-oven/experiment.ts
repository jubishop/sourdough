// The Dutch oven experiment. It matches the Dutch oven baseline, and every
// change goes to both files, until the owner asks for an experiment by that
// name. The site highlights every difference, so edit only what the experiment
// changes.
import { Circle, CookingPot, Flame, FlaskConical, Snowflake, Sparkles } from 'lucide-react';

import { mixDough, motherRefresh, stretchAndFold, wakeStarter } from '../shared';
import type { Recipe, RecipeStep } from '../types';

const steps: RecipeStep[] = [
  wakeStarter,
  mixDough(420),
  stretchAndFold('After the last fold, lightly coat the bottom and sides of the 2-quart glass proofing container with olive oil. Gently transfer the dough into it and cover it.'),
  {
    id: 'bulk',
    phase: 'Bulk fermentation',
    time: '78°F',
    icon: FlaskConical,
    title: 'Let the dough rise to the 1 qt mark',
    body: 'Place the covered container in the proofing box at **78°F**. Leave the dough undisturbed until it reaches the **1 qt mark** where it meets the glass. Read the level at the side, below the domed center.',
  },
  {
    id: 'shape',
    phase: 'Day 1',
    time: 'At the 1 qt mark',
    icon: Circle,
    title: 'Shape and place in the banneton',
    details: [
      'Take the container out of the proofing box. Tilt it gently and ease the dough onto a clean, dry counter. Use a bowl scraper to release any dough clinging to the glass.',
      'Shape the dough. Then lift the loaf with both hands into your cotton banneton with the smooth side down and the seam side up.',
      'Place the entire banneton inside a large Ziploc bag and seal it closed to keep the moisture in.',
    ],
  },
  {
    id: 'cold-proof',
    phase: 'Overnight',
    time: '8–16 hr at ~38°F',
    icon: Snowflake,
    title: 'Cold-proof overnight',
    body: 'Refrigerate the sealed banneton right after shaping. Cold-proof for 8–16 hours at about 38°F. Keep the loaf chilled until the Dutch oven is ready.',
    cue: 'Set out the King Arthur silicone loaf lifter, parchment and scissors.',
  },
  {
    id: 'preheat',
    phase: 'Day 2',
    time: 'At least 60 min',
    icon: Flame,
    title: 'Preheat to 485°F · dial 500°F',
    body: 'Loosely crumple aluminum foil and flatten it into a level disk about **¼ inch thick**. Fit it to the bottom of the shallow half of the Dutch oven. Set the dial to **500°F** and preheat both halves with the foil in place for at least 60 minutes.',
    cue: 'Keep the silicone lifter out until loading. Leave the dial at 500°F for the first 20 minutes of baking. Check that the oven stays within the lifter’s 500°F limit.',
  },
  {
    id: 'load',
    phase: 'Day 2',
    time: 'After 8–16 hr',
    icon: CookingPot,
    title: 'Score and load the loaf',
    body: 'When the Dutch oven is fully preheated and the cold proof is complete, take the loaf from the refrigerator.',
    details: [
      'Lay a sheet of parchment on the counter. Hold the banneton close to it and gently turn the cold loaf out onto the parchment, smooth side up.',
      'Trim the parchment all the way around the loaf until it is **just barely wider than the loaf**.',
      'Lay the King Arthur silicone lifter flat beside the loaf. Move the parchment and loaf together onto the lifter and center them.',
      'Score a big X in the smooth top with two diagonal cuts that cross in the center. Start and end each cut about 1 inch from the edge of the dough. Hold the blade straight down and cut ½ inch deep.',
      'Remove the hot Dutch oven. Use the lifter handles to lower the loaf onto the foil pad in the shallow half, centered in the pot. Leave the lifter and parchment under the loaf throughout the bake.',
      '**Tuck both lifter handles inside the Dutch oven.** Check that the handles and parchment are clear of the rim, then cover with the deep half so it sits flush.',
    ],
    cue: 'The Dutch oven and lid are extremely hot. Use dry oven mitts and keep your hands clear of the iron.',
  },
  {
    id: 'covered-bake',
    phase: 'Bake',
    time: '40 min covered',
    icon: CookingPot,
    title: 'Bake covered · dial 500°F, then 350°F',
    body: 'Bake covered for **20 minutes** with the dial at **500°F**. Without opening the oven, turn the dial down to **350°F** and bake for **20 more minutes** with the lid on.',
    cue: 'At 40 minutes, remove the lid and let the steam clear. If you can reach the loaf safely, slide the rack partway out and leave the Dutch oven on it. Use an instant-read thermometer to check and record the temperature at the center of the loaf. The target is **185°F**. Slide the rack back in.',
  },
  {
    id: 'uncovered-bake',
    phase: 'Bake',
    time: '20 min uncovered',
    icon: Flame,
    title: 'Finish uncovered at 335°F · dial 350°F',
    body: 'Keep the dial at **350°F**. Leave the loaf in the Dutch oven and bake uncovered for **20 minutes**. Then take the Dutch oven out.',
  },
  {
    id: 'cool',
    phase: 'Finish',
    time: 'At least 3 hr',
    icon: Sparkles,
    title: 'Let the crumb set',
    body: 'As soon as the loaf is out of the oven, remove it from the Dutch oven, peel the parchment off the base, set the loaf on a wire rack, and immediately brush the crust with olive oil. Cool uncovered for at least 3 hours before slicing. Let it cool longer if it is still warm.',
    cue: 'Cutting early can make a properly baked loaf seem gummy.',
  },
];

export const experiment: Recipe = { steps, motherRefresh };
