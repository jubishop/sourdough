// The loaf pan experiment: what the owner is trying on the next loaf pan bake.
// The site highlights every difference from the loaf pan baseline, so edit only
// what the experiment changes.
import { CookingPot, Flame, FlaskConical, Hourglass, Snowflake, Sparkles } from 'lucide-react';

import { mixDough, motherRefresh, stretchAndFold, wakeStarter } from '../shared';
import type { Recipe, RecipeStep } from '../types';

// Steps unique to this path take a `pan-` ID, so checklist progress never
// carries over from a Dutch oven step.
const steps: RecipeStep[] = [
  wakeStarter,
  mixDough,
  stretchAndFold('Before transferring the dough, set a silicone liner inside your loaf pan. Then line it with parchment paper that sticks out above the rim, enough to lift the baked loaf out by it. After the last session, gently transfer the dough to the lined pan and cover it with plastic wrap.'),
  {
    id: 'pan-rise',
    phase: 'Bulk fermentation',
    time: '6 hr at 78°F',
    icon: FlaskConical,
    title: 'Rise for 6 hours at 78°F',
    body: 'Place the covered loaf pan inside the proofing box set to 78°F. Leave the dough undisturbed for 6 hours.',
  },
  {
    id: 'pan-cold-proof',
    phase: 'Overnight',
    time: '8–16 hr at ~38°F',
    icon: Snowflake,
    title: 'Cold-proof overnight',
    body: 'Keep the same plastic wrap on and move the covered loaf pan straight from the proofing box to the refrigerator. Refrigerate for 8–16 hours. Bake directly from the refrigerator.',
  },
  {
    id: 'pan-load',
    phase: 'Day 2',
    time: 'After 8–16 hr · no preheat',
    icon: CookingPot,
    title: 'Score, cover, and load the pan',
    body: 'When your chosen 8–16-hour cold proof is complete, take the loaf pan from the refrigerator and take off the plastic wrap. Do not preheat the oven.',
    details: [
      'Score one long cut lengthwise down the middle of the loaf. Start and end it about 1 inch from the ends of the dough. Hold the blade straight down and cut ¼ inch deep.',
      'Turn the second matching loaf pan upside down and set it on top as a lid.',
      'Place the covered pan in the cold oven.',
    ],
  },
  {
    id: 'pan-covered-bake',
    phase: 'Bake',
    time: '45 min covered',
    icon: CookingPot,
    title: 'Bake covered at 440°F from a cold oven',
    body: 'Turn the oven on to 440°F and start timing right away; the warm-up counts toward the 45 minutes. Bake with the top pan on for 45 minutes. The covered bake traps steam so the loaf can expand.',
  },
  {
    id: 'pan-rack-bake',
    phase: 'Bake',
    time: '60 min on the rack',
    icon: Flame,
    title: 'Bake uncovered on the oven rack at 365°F',
    body: 'Lift off the top pan, take the loaf pan out of the oven, close the oven door to hold the heat, and lower the oven to 365°F. Lift the loaf out of the pan by the parchment and peel the parchment away from its sides, leaving it underneath the loaf to keep the oven rack clean. Set the loaf on its parchment directly on the oven rack and bake uncovered for 60 minutes at 365°F. With its sides exposed, the loaf dries out more.',
    cue: 'Both pans and the loaf are extremely hot. Use dry oven mitts.',
  },
  {
    id: 'pan-oven-dry',
    phase: 'Bake',
    time: '60 min, oven off',
    icon: Hourglass,
    title: 'Dry in the turned-off oven for 60 minutes',
    body: 'Optionally, first probe the center of the loaf with a thermometer. If it reads below 208°F, adjust the next bake; do not bake this loaf longer. Then turn the oven off and leave the loaf on its parchment on the rack, with the door closed, for 60 minutes. The falling heat keeps drying the loaf as it slowly cools. Then, with dry oven mitts, lift the loaf out of the oven by the parchment.',
  },
  {
    id: 'pan-cool',
    phase: 'Finish',
    time: 'At least 3 hr',
    icon: Sparkles,
    title: 'Let the crumb set',
    body: 'As soon as the loaf is out of the oven, peel the parchment off its base, set the loaf on a wire rack, and immediately brush the crust with olive oil. Cool uncovered for at least 3 hours before slicing. Let it cool longer if it is still warm.',
    cue: 'Cutting early can make a properly baked loaf seem gummy.',
  },
];

export const experiment: Recipe = { steps, motherRefresh };
