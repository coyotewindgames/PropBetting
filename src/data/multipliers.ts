// Default (editable) PrizePicks multipliers – user can tune in UI if they change over time
export const DEFAULT_MULTIPLIERS = {
  power: { 2: 3.0, 3: 5.0, 4: 10.0, 5: 20.0, 6: 25.0 },
  flex:  { 3: { allHit: 2.25, oneMiss: 1.25 }, 5: { allHit: 10.0, oneMiss: 2.0 }, 6: { allHit: 25.0, oneMiss: 2.5, twoMiss: 0.0 } },
};
