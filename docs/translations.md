# Translations

mdconnect speaks English and thirteen other languages. The thirteen were translated automatically, and Settings says so until a speaker has read them. Corrections go to [issue #39](https://github.com/ernest0vm/mdconnect/issues/39) or in a pull request.

## Where the text is

Each language is one file in `packages/app/src/features/language/messages/`. `en.ts` is the source: its type is what the others must provide, so a missing message does not compile. Two texts live elsewhere:

- `es-ES.ts` holds only what differs from `es-419.ts`.
- The reason macOS shows when it asks for the microphone is in `apps/desktop/resources/mac/<language>.lproj/InfoPlist.strings`.

## Rules

- A comment above a message in `en.ts` says what its translations must not lose. The warnings before erasing and the notices that ask for consent matter most.
- Keep the names of products, services and formats: MiniDisc, NetMD, Shazam, SP, LP2.
- Keep the tags, such as `<link>…</link>`.
- Write any text that depends on a count with `plural`, and give it every form the language uses. The type check asks for the forms passed to `plural`; it cannot see a count handled without it. For Arabic and Russian, `plurals.test.ts` also holds the exact text of each form.
- In Arabic, put `isolate()` around inserted text, so that a Latin title does not reorder the sentence.
- The Language section's title keeps the word "Language", as the way back for someone who cannot read the rest.

When a speaker has read a whole language, set its `reviewed` flag in `packages/app/src/features/language/languages.ts`.

## Glossary

| Language              | Disc     | Track | Deck      | Upload        | Full-width title         | Write-protected            | Identify    |
| --------------------- | -------- | ----- | --------- | ------------- | ------------------------ | -------------------------- | ----------- |
| Spanish (both)        | disco    | pista | grabadora | transferencia | título de ancho completo | protegido contra escritura | identificar |
| French                | disque   | piste | platine   | transfert     | titre pleine chasse      | protégé en écriture        | identifier  |
| Portuguese (Brazil)   | disco    | faixa | gravador  | transferência | título de largura total  | protegido contra gravação  | identificar |
| Portuguese (Portugal) | disco    | faixa | gravador  | transferência | título de largura total  | protegido contra escrita   | identificar |
| German                | Disc     | Track | Rekorder  | Übertragung   | vollbreiter Titel        | schreibgeschützt           | erkennen    |
| Russian               | диск     | трек  | дека      | перенос       | полноширинное название   | защищён от записи          | распознать  |
| Arabic                | قرص      | مقطع  | مسجّل     | نقل           | عنوان كامل العرض         | محمي من الكتابة            | تعرّف       |
| Hindi                 | डिस्क    | ट्रैक | डेक       | ट्रांसफ़र     | पूरी चौड़ाई वाला शीर्षक  | राइट-प्रोटेक्टेड           | पहचानना     |
| Chinese (Simplified)  | 碟片     | 曲目  | 录音机    | 传输          | 全角标题                 | 已写保护                   | 识别        |
| Chinese (Traditional) | 碟片     | 曲目  | 錄音座    | 傳輸          | 全形標題                 | 已防寫                     | 辨識        |
| Japanese              | ディスク | 曲    | デッキ    | 転送          | 全角タイトル             | 書き込み禁止               | 曲を認識    |
| Korean                | 디스크   | 트랙  | 데크      | 전송          | 전각 제목                | 쓰기 방지됨                | 곡 인식     |
