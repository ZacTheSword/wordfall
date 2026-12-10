/* ----- Amnesia: the Jelly eats letters ----- */
// A jellyfish hovers over the board, and every minute it does something new. Hunger: it eats a letter (that letter's
// tiles go hollow and spell nothing, and it stops falling); fill its belly with points in time and the letter comes
// back, or it's gone for good. Fog: letters go blank soon after they land, and a word using a blank scores x2.
// Spit: every third piece carries a dead letter that lands as a stone. Nap: a breather, and filling its belly wins
// back the oldest lost letter. Speed tops out at half the usual; no hazards and no bonus word.
const AMN_INTRO = 20000;                 // it naps for the first 20s
const AMN_PHASE = 60000;                 // then a new phase every minute: Hunger every other minute, Fog, Spit or Nap between
const AMN_MEAL = 25000;                  // the time to fill its belly once it has eaten
const AMN_WARN = 5000;                   // the letter it's about to eat glows for 5s first
const AMN_BELLY = 250, AMN_BELLY_UP = 50, AMN_BELLY_MAX = 500;   // points to fill it (times the points multiplier): 250, then 50 more each meal, up to 500
const AMN_FOG_MS = 3000;                 // Fog: a letter goes blank 3s after it lands
const AMN_FOG_X = 2;                     // a word using a blank letter
const AMN_SPIT_EVERY = 3;                // Spit: every third piece carries a dead letter
const AMN_LOST_MAX = 6;                  // at most 6 letters lost for good, and only one of them a vowel
const AMN_SPEED = 0.5;                   // speed tops out at half the usual
const AMN_ABL = { nap: 'Nap', hunger: 'Hunger', fog: 'Fog', spit: 'Spit' };
