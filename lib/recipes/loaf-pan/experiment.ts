// The loaf pan experiment: what the owner is trying on the next loaf pan bake.
// The site highlights every difference from the loaf pan baseline, so edit only
// what the experiment changes.
import { CookingPot, Flame, FlaskConical, Snowflake, Sparkles } from 'lucide-react';

import { mixDough as sharedMixDough, motherRefresh, stretchAndFold as sharedStretchAndFold, wakeStarter } from '../shared';
import type { Recipe, RecipeStep } from '../types';

// The loaf pan's own copy of the shared mix step, with 450 g water instead of
// 400 g, the C-shaped bread paddle instead of the flat paddle throughout, and a
// round of Rubaud mixing after the move to the glass bowl.
// It keeps the step's ID so saved progress carries over.
const mixDough: RecipeStep = {
  ...sharedMixDough,
  body: 'Turn the screw that sets how far your stand mixer head lowers three-quarters of a turn (270°) tighter, and attach the C-shaped bread paddle, which does not reach as low as the flat paddle. In the mixer bowl, mix all 450 g water, 100 g active starter (levain), and 12 g salt with the bread paddle until the starter is dispersed and the salt dissolves. Then immediately add 500 g King Arthur Golden Whole Wheat Flour and keep mixing until reasonably uniform, with no dry pockets. Afterward, turn the screw back the same three-quarters of a turn so the flat paddle fits again. Then move the dough into a large glass bowl, which is easier to work with during stretch and fold, and immediately do a round of Rubaud mixing in it.',
  cue: 'The dough is at about 90.9% total hydration. Wet your hands lightly; do not add flour to make it easier to handle.',
};

// The loaf pan's own copy of the shared stretch and fold step, with 20–30
// minutes before each session instead of 30, timed from the Rubaud round, and
// the Rubaud method in every session. It keeps the step's ID so saved
// progress carries over.
const stretchAndFold = (transfer: string): RecipeStep => ({
  ...sharedStretchAndFold(transfer),
  time: '4–6 sessions · 20–30 min before each',
  body: 'Stretch and fold for four to six sessions, using the Rubaud method in every session. Rest 20–30 minutes before each session, starting after the Rubaud round at the end of mixing.',
});

// Steps unique to this path take a `pan-` ID, so checklist progress never
// carries over from a Dutch oven step.
const steps: RecipeStep[] = [
  wakeStarter,
  mixDough,
  stretchAndFold('Before transferring the dough, set a silicone liner inside your loaf pan. Then line it with parchment paper that sticks out above the rim, enough to lift the baked loaf out by it. After the last session, gently transfer the dough to the lined pan and cover it with plastic wrap.'),
  {
    id: 'pan-rise',
    phase: 'Bulk fermentation',
    time: 'Until 1 cm below the rim',
    icon: FlaskConical,
    title: 'Rise until 1 cm below the rim',
    body: 'Place the covered loaf pan inside the proofing box set anywhere from 72°F to 78°F, depending on how soon you want the rise to finish; warmer finishes sooner. Leave the dough undisturbed until the dough at the sides of the pan is 1 cm below the rim.',
  },
  {
    id: 'pan-cold-proof',
    phase: 'Overnight',
    time: '8–16 hr at ~38°F',
    icon: Snowflake,
    title: 'Cold-proof overnight',
    body: 'Take off the plastic wrap, then place the loaf pan inside a large Ziploc bag and seal it closed to keep the moisture in. Refrigerate immediately for 8–16 hours. Bake directly from the refrigerator.',
  },
  {
    id: 'pan-load',
    phase: 'Day 2',
    time: 'After 8–16 hr · no preheat',
    icon: CookingPot,
    title: 'Score, cover, and load the pan',
    body: 'When your chosen 8–16-hour cold proof is complete, take the loaf pan from the refrigerator and remove it from the Ziploc bag. Do not preheat the oven.',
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
    title: 'Bake covered at 465°F from a cold oven',
    body: 'Turn the oven on to 465°F and start timing right away; the warm-up counts toward the 45 minutes. Bake with the top pan on for 45 minutes. The covered bake traps steam so the loaf can expand.',
  },
  {
    id: 'pan-uncovered-bake',
    phase: 'Bake',
    time: '30 min uncovered',
    icon: Flame,
    title: 'Bake uncovered at 315°F',
    body: 'Lift off the top pan, lower the oven to 315°F, and bake for 30 minutes. The uncovered bake lets the crust dry and brown. Then take the loaf pan out of the oven and close the oven door to hold the heat.',
    cue: 'Both pans are extremely hot. Use dry oven mitts.',
  },
  {
    id: 'pan-rack-bake',
    phase: 'Bake',
    time: '30 min on the rack',
    icon: Flame,
    title: 'Finish on the oven rack at 315°F',
    body: 'Lift the loaf out of the pan by the parchment and peel the parchment away from its sides, leaving it underneath the loaf to keep the oven rack clean. Set the loaf on its parchment directly on the oven rack and bake for the final 30 minutes at 315°F. With its sides exposed, the loaf dries out more. Then lift the loaf out of the oven by the parchment.',
    cue: 'The loaf is extremely hot. Use dry oven mitts.',
  },
  {
    id: 'pan-cool',
    phase: 'Finish',
    time: 'At least 3 hr',
    icon: Sparkles,
    title: 'Let the crumb set',
    body: 'As soon as the loaf is out of the oven, peel the parchment off its base and set the loaf on a wire rack. Optionally, probe its center with a thermometer. If it reads below 208°F, adjust the next bake; do not put this loaf back in the oven. Then immediately brush the crust with olive oil. Cool uncovered for at least 3 hours before slicing. Let it cool longer if it is still warm.',
    cue: 'Cutting early can make a properly baked loaf seem gummy.',
  },
];

export const experiment: Recipe = { steps, motherRefresh };
