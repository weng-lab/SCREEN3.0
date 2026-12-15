import { useState } from "react";

/**
 * Props for a next/link that prefetches on hover, focus or touch instead of when it scrolls into view.
 * Meant for links rendered on every page, which bots that render pages would otherwise prefetch on every load.
 */
export function useIntentPrefetch() {
  const [hasIntent, setHasIntent] = useState(false);
  const onIntent = () => setHasIntent(true);

  return {
    prefetch: hasIntent ? ("auto" as const) : false,
    onMouseEnter: onIntent,
    onFocus: onIntent,
    onTouchStart: onIntent,
  };
}
