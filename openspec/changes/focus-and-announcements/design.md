# Design

## Decisions

### Unavailable controls keep the focus

A native `disabled` control drops the focus, so a button that becomes unavailable while a task runs uses `aria-disabled` and ignores the press, as `Action` already does. Controls that can't have the focus at that moment keep `disabled`.

### The focus moves with the task

| When                                  | The focus goes to                                                                |
| ------------------------------------- | -------------------------------------------------------------------------------- |
| Exit, or the device is unplugged      | Connect device, if nothing else has it                                           |
| The device chooser is cancelled       | Stays on Connect device                                                          |
| Clear                                 | The checkbox that selects every track                                            |
| A file is removed from Add tracks     | Remove of the file that took its place, or Add more files                        |
| A question about sending data appears | The question; once answered, the control that asked                              |
| An upload or a recording starts       | The text that says what is happening, not Cancel: a stray Enter must not stop it |
| An upload or a recording ends         | Done                                                                             |
| The upload dialog closes              | Add tracks                                                                       |
| Listening starts                      | The text with the progress                                                       |
| Listening ends                        | Identify by listening                                                            |
| Ungroup is saved                      | The first track of the group                                                     |
| Every track was deleted               | The track area                                                                   |

A dialog that opens another one gives nothing back when it closes: Radix would move the focus one tick after the next dialog took it.

### One live region per task

Each dialog has one polite region that is there from the start, so screen readers notice its changes. It holds the track being worked on ("Track 2 of 3") and then the outcome. Percentages leave the live regions; the meters still hold them for whoever asks. Radix hides the page behind a dialog from assistive technology, so a result has to be told inside the dialog that is open.

### The question is one component

Add tracks and Identify ask the same way before sending data, so both use `ConsentPrompt`, which takes the focus when it appears.

## Platforms

The screens are shared, so this holds for both apps. Only the desktop app has its own device chooser, a dialog that returns the focus to Connect device.
