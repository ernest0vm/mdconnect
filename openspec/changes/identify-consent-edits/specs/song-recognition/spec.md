# song-recognition Delta

## ADDED Requirements

### Requirement: Changes while the app asks for consent

When the user agrees to send data to a service, the app SHALL use the titles, the selection and the search text as they are at that moment, not as they were when it asked. When nothing is left to identify or to search for, it SHALL send nothing. The user SHALL NOT be able to agree while new titles are being saved.

#### Scenario: Title typed during the question

- **WHEN** the app asks for consent to listen to track 1, and the user types a title for it and then agrees
- **THEN** track 1 is not played and keeps the title typed

#### Scenario: Search text changed during the question

- **WHEN** the app asks for consent to search for "Dawn", and the user changes the text to "Dusk" and then agrees
- **THEN** only "Dusk" is sent

#### Scenario: Search text cleared during the question

- **WHEN** the user clears the search text during the question and then agrees
- **THEN** nothing is sent

#### Scenario: Titles being saved

- **WHEN** the user applies new titles during the question
- **THEN** "Agree and continue" is unavailable until they are saved or refused
