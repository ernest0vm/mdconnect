import type { Messages } from '../language/messages/en';
import {
  THEME_OPTIONS,
  TRANSPARENCY_OPTIONS,
  type AppearanceChoice,
  type ThemeOption,
  type TransparencyOption,
} from './appearance-choice';

export interface AppearanceOption<V extends string> {
  readonly value: V;
  readonly label: string;
  readonly hint?: string;
}

export type AppearanceGroup =
  | {
      readonly field: 'theme';
      readonly legend: string;
      readonly options: readonly AppearanceOption<ThemeOption>[];
    }
  | {
      readonly field: 'transparency';
      readonly legend: string;
      readonly options: readonly AppearanceOption<TransparencyOption>[];
    };

/** The two choice groups of the Appearance section, in display order. */
export function appearanceGroups(m: Messages): readonly AppearanceGroup[] {
  const a = m.appearance;
  return [
    {
      field: 'theme',
      legend: a.theme,
      options: [
        { value: 'system', label: a.system, hint: a.themeSystemHint },
        { value: 'light', label: a.light },
        { value: 'dark', label: a.dark },
      ],
    },
    {
      field: 'transparency',
      legend: a.transparency,
      options: [
        { value: 'system', label: a.system, hint: a.transparencySystemHint },
        { value: 'reduced', label: a.reduced, hint: a.reducedHint },
        { value: 'glass', label: a.glass, hint: a.glassHint },
      ],
    },
  ];
}

const isOneOf = <T extends string>(options: readonly T[], value: string): value is T =>
  (options as readonly string[]).includes(value);

/** The choice with `value` set on the group's own field; unchanged if the value is not one of its options. */
export function withOption(
  choice: AppearanceChoice,
  group: AppearanceGroup,
  value: string,
): AppearanceChoice {
  if (group.field === 'theme') {
    return isOneOf(THEME_OPTIONS, value) ? { ...choice, theme: value } : choice;
  }
  return isOneOf(TRANSPARENCY_OPTIONS, value) ? { ...choice, transparency: value } : choice;
}
