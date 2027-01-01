// Both paths use the same starter build and mixing method. The site names the
// flour only as 100% whole wheat, never by brand or type.
import { RotateCcw, Scale, Sprout } from 'lucide-react';

import type { Recipe, RecipeStep } from './types';

const starterInspection = 'Discard the entire starter if you see mold or pink/orange streaks.';
const motherStorageGuidance = 'Let it develop more before refrigerating if you plan to use it again sooner.';

export const wakeStarter: RecipeStep = {
  id: 'starter',
  phase: 'Evening before day 1',
  time: '~10–14 hr to at least double',
  icon: Sprout,
  title: 'Wake up the starter',
  body: 'Make the baking build in a separate temporary container so you can clean the mother jar while it ripens.',
  details: [
    starterInspection,
    'Take the mother starter from the refrigerator. Move 10 g into the temporary container; discard what remains in the mother jar.',
    'Add 60 g water + 60 g of 100% whole wheat flour.',
    'Wash and dry the empty mother jar while the build ripens at your pantry temperature.',
  ],
};

// The dough holds 500 g flour plus 100 g levain of equal parts water and flour,
// so total hydration counts 50 g of each from the levain.
export const mixDough = (waterGrams: number): RecipeStep => {
  const hydration = (((waterGrams + 50) / 550) * 100).toFixed(1);
  return {
    id: 'mix',
    phase: 'Day 1',
    time: 'Mix until uniform',
    icon: Scale,
    title: 'Mix the dough',
    body: `In your stand mixer bowl, mix all ${waterGrams} g water, 100 g active starter (levain), and 12 g salt with the paddle until the starter is dispersed and the salt dissolves. Then immediately add 500 g of 100% whole wheat flour and mix with the paddle until reasonably uniform, with no dry pockets. Then move the dough into a large glass bowl, which is easier to work with during stretch and fold, and immediately do a round of Rubaud mixing in it.`,
    cue: `The dough is at about ${hydration}% total hydration. Wet your hands lightly; do not add flour to make it easier to handle.`,
  };
};

// Each path specifies where to leave the dough after the last fold.
export const stretchAndFold = (transfer: string): RecipeStep => ({
  id: 'slap-and-fold',
  phase: 'Day 1',
  time: '4–6 sessions · 20–45 min before each',
  icon: RotateCcw,
  title: 'Stretch and fold',
  body: 'Stretch and fold for four to six sessions. Start with the Rubaud method until the gluten has started to develop. After the Rubaud round at the end of mixing, rest 20 minutes before the first session. Add 5 minutes to each successive rest.',
  cue: `Rest 20, 25, 30, and 35 minutes before sessions 1–4. If you continue, rest 40 minutes before session 5 and 45 minutes before session 6. During every wait, keep the dough covered in the glass bowl outside the proofing box. ${transfer}`,
});

export const motherRefresh: Recipe['motherRefresh'] = {
  afterStep: 'mix',
  label: 'Alongside the bulk',
  title: 'Refresh the mother starter',
  flow: 'Keep making the loaf while this jar rests.',
  instructions: [
    'Put around **10 g** of ripe build into the clean mother jar. Add **40 g water and 40 g fresh flour**.',
    `Mix and cover. Let it rest in your 70°F pantry, then put it back in the fridge. ${motherStorageGuidance}`,
  ],
};
