// The loaf pan experiment: what the owner is trying on the next loaf pan bake.
// The site highlights every difference from the loaf pan baseline, so edit only
// what the experiment changes.
import { CookingPot, Flame, FlaskConical, Snowflake, Sparkles, Timer } from 'lucide-react';

import { mixDough, motherRefresh, stretchAndFold, wakeStarter } from '../shared';
import type { Recipe, RecipeStep } from '../types';

// Steps unique to this path take a `pan-` ID, so checklist progress never
// carries over from a Dutch oven step.
const steps: RecipeStep[] = [
  wakeStarter,
  mixDough(400),
  stretchAndFold('Before transferring the dough, set a silicone liner inside your loaf pan. Then line it with parchment paper that sticks out above the rim, enough to lift the baked loaf out by it. After the last session, gently transfer the dough to the lined pan and cover it with plastic wrap.'),
  {
    id: 'pan-rise',
    phase: 'Bulk fermentation',
    time: '8 hr at 78°F',
    icon: FlaskConical,
    title: 'Rise for 8 hours at 78°F',
    body: 'After the last fold, put the covered loaf pan in the proofing box at 78°F. Start an 8-hour timer when the pan goes in. Leave the dough undisturbed until the timer ends, then refrigerate.',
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
    time: '75 min on the rack',
    icon: Flame,
    title: 'Bake uncovered on the oven rack at 340°F',
    body: 'Lift off the top pan, take the loaf pan out of the oven, close the oven door to hold the heat, and lower the oven to 340°F. Lift the loaf out of the pan by the parchment and peel the parchment away from its sides, leaving it underneath the loaf to keep the oven rack clean. Set the loaf on its parchment directly on the oven rack and bake uncovered for 75 minutes at 340°F.',
    cue: 'Both pans and the loaf are extremely hot. Use dry oven mitts.',
  },
  {
    id: 'pan-oven-off',
    phase: 'Dry',
    time: '30 min · oven off',
    icon: Timer,
    title: 'Leave the loaf in the closed oven',
    body: 'Turn the oven off without opening the door. Leave the loaf on the rack with the door closed for 30 minutes.',
  },
  {
    id: 'pan-cool',
    phase: 'Finish',
    time: 'At least 3 hr',
    icon: Sparkles,
    title: 'Let the crumb set',
    body: 'After 30 minutes, lift the loaf out by the parchment. Peel the parchment off the base and set the loaf on a wire rack. Immediately brush the warm crust, including the sides, with a thin coat of olive oil. Cool uncovered for at least 3 hours before slicing. Let it cool longer if it is still warm.',
    cue: 'Cutting early can make a properly baked loaf seem gummy.',
  },
];

export const experiment: Recipe = { steps, motherRefresh };
