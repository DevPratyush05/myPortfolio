/**
 * Deliberate fallback when the black-hole renderer cannot initialize.
 */
export function BlackHoleFallback() {
  return (
    <div className="blackhole-fallback" role="img" aria-label="Black hole">
      <div className="blackhole-fallback__shadow" aria-hidden="true" />
    </div>
  );
}
