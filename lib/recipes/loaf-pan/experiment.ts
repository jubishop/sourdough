// The loaf pan experiment: what the owner is trying on the next loaf pan bake.
// The site highlights every difference from the loaf pan baseline, so edit only
// what the experiment changes.
import { CookingPot, Flame, FlaskConical, Snowflake, Sparkles } from 'lucide-react';

import { mixDough, motherRefresh, stretchAndFold, wakeStarter } from '../shared';
import type { Recipe, RecipeStep } from '../types';

// Steps unique to this path take a `pan-` ID, so checklist progress never
// carries over from a Dutch oven step.
const steps: RecipeStep[] = [
  wakeStarter,
  mixDough(400),
  stretchAndFold('Before transferring the dough, set a silicone liner inside your loaf pan. Fit parchment over the silicone. Check that both liners are rated for 475°F and trim any paper extending past the rim. After the last session, gently transfer the dough to the lined pan and cover it with plastic wrap.'),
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
    body: 'Keep the same plastic wrap on and move the covered loaf pan straight from the proofing box to the refrigerator. Refrigerate for 8–16 hours. Keep the dough in this pan through preheating and the covered bake.',
  },
  {
    id: 'pan-load',
    phase: 'Day 2',
    time: 'Allow 30–45 min',
    icon: CookingPot,
    title: 'Fully preheat the empty oven to 475°F',
    body: 'Set the dial to **490°F** for a target of **475°F** in this oven. Leave both pans out. Let the filled pan rest on the counter with the plastic wrap on while the oven heats.',
    details: [
      'Once the oven is fully preheated, remove the plastic wrap. Score one long cut lengthwise down the middle, starting and ending about 1 inch from the ends. Hold the blade straight down and cut ¼ inch deep.',
      'Invert the second matching loaf pan over the first as a lid. Place the covered pan on the oven rack.',
    ],
    cue: 'This oven runs about 15°F cool. On a calibrated oven, use the target temperatures of 475°F and 325°F.',
  },
  {
    id: 'pan-covered-bake',
    phase: 'Bake',
    time: '30 min covered',
    icon: CookingPot,
    title: 'Bake covered at 475°F · dial 490°F',
    body: 'Start the 30-minute timer when the covered pan goes into the fully preheated oven. Leave the lid on until the timer rings.',
    cue: 'Using dry oven mitts, remove the pans and lift off the lid. **Check the center once at 30 minutes** and record the reading. Aim for **above 185°F**. Keep the probe clear of the pan. Move straight to the uncovered bake even if the reading is low. Use both readings and the cooled crumb to plan the next bake.',
  },
  {
    id: 'pan-rack-bake',
    phase: 'Bake',
    time: '45 min uncovered',
    icon: Flame,
    title: 'Finish on the rack at 325°F · dial 340°F',
    body: 'Turn the dial down to **340°F**. Use the silicone handles to lift the loaf out of the pan. Remove the silicone and peel the parchment back from the sides, leaving it under the loaf. Return the loaf directly to the oven rack and bake uncovered for **45 minutes**.',
    cue: 'Start timing as soon as the loaf goes back in. If the sides start to bow, keep the loaf in the uncovered pan until it holds its shape. Count that time toward the 45 minutes.',
  },
  {
    id: 'pan-cool',
    phase: 'Finish',
    time: 'At least 3 hr',
    icon: Sparkles,
    title: 'Check for 208°F, then oil and cool',
    body: 'After 45 minutes uncovered, take the loaf out and **check the center again right away**. Record the temperature. The target is **208°F**. Peel off the parchment, set the loaf on a wire rack and immediately brush the warm crust, including the sides, with a thin coat of olive oil. Cool uncovered for at least 3 hours before slicing. Let it cool longer if it is still warm.',
    cue: 'Cutting early can make a properly baked loaf seem gummy.',
  },
];

export const experiment: Recipe = { steps, motherRefresh };
