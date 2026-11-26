/**
 * Deliberate fallback when the black-hole renderer cannot initialize.
 * Never leaves a blank page; preserves the dark void aesthetic without
 * replacing the scene with a fake image.
 */
export function BlackHoleFallback() {
  return (
    <div className="blackhole-fallback" role="img" aria-label="Black hole">
      <div className="blackhole-fallback__shadow" aria-hidden="true" />
    </div>
  );
}
