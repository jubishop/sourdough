// The Dutch oven experiment: what the owner is trying on the next loaf. The site
// highlights every difference from the Dutch oven baseline, so edit only what the
// experiment changes.
import { Circle, CookingPot, Flame, FlaskConical, Snowflake, Sparkles } from 'lucide-react';

import { buildStarter, mixDough, motherRefresh, stretchAndFold } from '../shared';
import type { Recipe, RecipeStep } from '../types';

const flour = 'Cairnspring Organic Whole Grain Expresso Bread Flour';

const steps: RecipeStep[] = [
  buildStarter(flour),
  mixDough(400, flour),
  stretchAndFold('After the last fold, leave the dough in the same glass bowl and cover it.'),
  {
    id: 'bulk',
    phase: 'Bulk fermentation',
    time: '8 hr at 78°F',
    icon: FlaskConical,
    title: 'Rise for 8 hours at 78°F',
    body: 'Put the covered glass bowl in the proofing box at 78°F. Start an 8-hour timer when the bowl goes in. Leave the dough undisturbed until the timer ends, then shape it.',
  },
  {
    id: 'shape',
    phase: 'Day 1',
    time: 'After 8 hours',
    icon: Circle,
    title: 'Shape and place in the banneton',
    details: [
      'Take the bowl out of the proofing box. Tilt it gently and ease the dough onto a clean, dry counter. Use a bowl scraper to release any dough clinging to the glass.',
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
    cue: 'Use parchment rated for at least 475°F. Leave out the usual 450°F paper and both perforated liners.',
  },
  {
    id: 'preheat',
    phase: 'Day 2',
    time: 'At least 60 min',
    icon: Flame,
    title: 'Preheat to 475°F · dial 490°F',
    body: 'Loosely crumple aluminum foil and flatten it into a level disk about **¼ inch thick**. Fit it to the bottom of the shallow half of the Dutch oven. Set the dial to **490°F** and preheat both halves with the foil in place for at least 60 minutes.',
    cue: 'Keep the silicone pieces out until loading. Leave the dial at 490°F through the entire covered bake.',
  },
  {
    id: 'load',
    phase: 'Day 2',
    time: 'After 8–16 hr',
    icon: CookingPot,
    title: 'Score and load the loaf',
    body: 'When the Dutch oven is fully preheated and the cold proof is complete, take the loaf from the refrigerator.',
    details: [
      'Center one round King Arthur silicone liner on the King Arthur round loaf lifter.',
      'Lay a sheet of parchment paper rated for at least 475°F over the banneton. Hold it in place and invert the banneton onto the counter. Lift off the banneton so the smooth side of the loaf faces up.',
      'Lift the loaf by the parchment and center it on the round silicone liner. Leave the parchment directly under the dough throughout the bake.',
      'Score a big X in the smooth top with two diagonal cuts that cross in the center. Start and end each cut about 1 inch from the edge of the dough. Hold the blade straight down and cut ½ inch deep.',
      'Remove the hot Dutch oven. Use the lifter handles to lower the loaf onto the foil pad in the shallow half. Keep the lifter, round liner and parchment under the loaf. Cover with the deep half.',
    ],
    cue: 'The Dutch oven and lid are extremely hot. Use dry oven mitts and keep your hands clear of the iron.',
  },
  {
    id: 'covered-bake',
    phase: 'Bake',
    time: '30 min covered',
    icon: CookingPot,
    title: 'Bake covered at 475°F · dial 490°F',
    body: 'Leave the dial at **490°F** and bake with the lid on for **30 minutes** from loading.',
  },
  {
    id: 'uncovered-bake',
    phase: 'Bake',
    time: '60 min uncovered',
    icon: Flame,
    title: 'Finish uncovered at 325°F · dial 340°F',
    body: 'Remove the lid and turn the dial down to **340°F**. Leave the loaf in the Dutch oven and bake uncovered for **60 minutes**. Then take the Dutch oven out.',
  },
  {
    id: 'cool',
    phase: 'Finish',
    time: 'At least 3 hr',
    icon: Sparkles,
    title: 'Let the crumb set',
    body: 'As soon as the loaf is out of the oven, remove it from the Dutch oven, place it on a wire rack, and immediately brush the crust with olive oil. Cool uncovered for at least 3 hours before slicing. Let it cool longer if it is still warm.',
    cue: 'Cutting early can make a properly baked loaf seem gummy.',
  },
];

export const experiment: Recipe = { steps, motherRefresh };
