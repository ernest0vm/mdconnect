export type Message = string | ((...args: readonly unknown[]) => string);

/** Every message of a catalog by its path. */
export function messagesOf(catalog: object, path = ''): [string, Message][] {
  return Object.entries(catalog).flatMap(([key, value]: [string, unknown]) => {
    const here = path === '' ? key : `${path}.${key}`;
    return typeof value === 'object' && value !== null
      ? messagesOf(value, here)
      : [[here, value as Message] as [string, Message]];
  });
}

/** Arguments for the messages that take a list: one item, and more. */
const LISTS: Readonly<Record<string, unknown[][]>> = {
  'import.ignored': [[[11]], [[11, 12]]],
  'upload.notAudio': [[['Sample A']], [['Sample A', 'Sample B']]],
  'upload.notUploaded': [[['Sample A']], [['Sample A', 'Sample B']]],
  'recording.tooLoud': [[['Sample A']], [['Sample A', 'Sample B']]],
};

/**
 * The arguments to try a message with. The types of its parameters are gone when the test runs, so
 * each parameter is tried as a text, as one and as a larger number, in every combination: among
 * them is the right one, such as a host with a count, with the count's singular and plural.
 */
export function argumentsFor(path: string, message: Message): unknown[][] {
  if (typeof message === 'string') return [[]];
  const combinations = Array.from({ length: message.length }).reduce<unknown[][]>(
    (before, _, position) =>
      [`Sample ${'ABCDE'.charAt(position)}`, 1, 21 + position].flatMap((sample) =>
        before.map((args) => [...args, sample]),
      ),
    [[]],
  );
  return LISTS[path] ?? combinations;
}

/** The text a message gives with these arguments. */
export const write = (message: Message | undefined, args: unknown[]) =>
  typeof message === 'function' ? message(...args) : (message ?? '');
