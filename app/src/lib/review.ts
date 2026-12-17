import * as StoreReview from 'expo-store-review';

/**
 * Asks for an App Store / Play rating once per app session, after the user has
 * gotten real value (a safest route found, a few areas explored).
 * iOS itself shows the prompt at most 3 times a year, so this never nags.
 */
const THRESHOLD = 3;
let points = 0;
let asked = false;

export function noteValue(weight = 1): void {
  if (asked) return;
  points += weight;
  if (points < THRESHOLD) return;
  asked = true;
  // Give the screen a moment to settle so the prompt doesn't interrupt.
  setTimeout(() => {
    StoreReview.isAvailableAsync()
      .then((ok) => (ok ? StoreReview.requestReview() : undefined))
      .catch(() => {});
  }, 1500);
}
