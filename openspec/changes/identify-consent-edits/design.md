# Design

## Decisions

- **The question keeps what was asked for, not how to do it.** It stored a function made when the user pressed the button, with the rows of that moment. Now it stores the method, or the row to search, and the answer reads the rows and the audio input as they are then.
- **The method is kept with the question.** Another tab can change the chosen method meanwhile, and the consent is only for the service that was named.
- **The rows are not disabled during the question.** CodeRabbit suggested it, but the search text can be the control that asked (with Enter), and a disabled field can't take the focus back. Someone may also want to correct a text after reading what will be sent.
- **No new dependency.** The desktop app and the web app share this code, and nothing depends on the operating system.
