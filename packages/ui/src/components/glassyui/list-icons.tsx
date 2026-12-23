/** Icons to arrange a list. Decorative: the buttons that use them carry the text labels. */
import { ICON } from './lib/icon';

/** An up-pointing arrow. */
export function MoveUpIcon() {
  return (
    <svg {...ICON}>
      <path d="M8 2.5l4.5 5h-3.5v6H7v-6H3.5z" />
    </svg>
  );
}

/** A down-pointing arrow. */
export function MoveDownIcon() {
  return (
    <svg {...ICON}>
      <path d="M8 13.5l4.5-5h-3.5v-6H7v6H3.5z" />
    </svg>
  );
}

/** A cross. */
export function RemoveIcon() {
  return (
    <svg {...ICON}>
      <path d="M4 4l8 8m0-8l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
