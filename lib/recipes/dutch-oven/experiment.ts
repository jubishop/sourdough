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
    cue: 'Keep all five liners and the parchment out of the Dutch oven during preheating.',
  },
  {
    id: 'preheat',
    phase: 'Day 2',
    time: 'At least 60 min',
    icon: Flame,
    title: 'Preheat to 475°F · dial 490°F',
    body: 'Set the dial to **490°F** and preheat the empty Dutch oven and lid for at least 60 minutes. Then turn the dial down to **465°F** before loading. Keep the loaf in the fridge while the pot cools toward 450°F.',
    cue: 'The cast iron stays hot after you turn down the dial. With the 450°F perforated liners and parchment, wait until you can verify that both the oven and the cooking surface are at or below 450°F. The dial alone cannot confirm this.',
  },
  {
    id: 'load',
    phase: 'Day 2',
    time: 'After 8–16 hr',
    icon: CookingPot,
    title: 'Score and load the loaf',
    body: 'Once the cold proof is complete and the oven and pot are within the liner temperature limit, take the loaf from the refrigerator.',
    details: [
      'Center a sheet of parchment paper over the open banneton, hold it in place, and invert the banneton and parchment together onto the countertop.',
      'Gently lift off the banneton. The seam is now underneath, and the smooth side faces up.',
      'Stack five liners from bottom to top. Start with the King Arthur round loaf lifter, center two perforated silicone liners on it, then add two plain, round King Arthur silicone liners on top. Center the loaf on the top liner, keeping the parchment under the dough.',
      'Score a big X in the smooth top with two diagonal cuts that cross in the center. Start and end each cut about 1 inch from the edge of the dough. Hold the blade straight down and cut ½ inch deep.',
      'Remove the hot Dutch oven. Hold the lifter handles to lower the scored loaf into the empty Dutch oven, with the parchment and liners between the loaf and the lifter. Put the lid on. Leave the lifter, liners, and parchment under the loaf during the bake.',
    ],
    cue: 'The Dutch oven and lid are extremely hot. Use dry oven mitts and keep your hands clear of the iron.',
  },
  {
    id: 'covered-bake',
    phase: 'Bake',
    time: '30 min covered',
    icon: CookingPot,
    title: 'Bake covered at 450°F · dial 465°F',
    body: 'Leave the dial at **465°F** and bake with the lid on for **30 minutes** from loading.',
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
