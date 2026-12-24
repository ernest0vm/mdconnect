const SAMPLE_RATE = 44_100;
const CHANNELS = 2;
const BYTES_PER_SAMPLE = 2;
const HEADER_BYTES = 44;

/** A silent stereo WAV file, as an MD deck records it (44.1 kHz, 16 bits). */
export function silentWav(seconds: number): Buffer {
  const frameBytes = CHANNELS * BYTES_PER_SAMPLE;
  const dataBytes = Math.round(seconds * SAMPLE_RATE) * frameBytes;
  const file = Buffer.alloc(HEADER_BYTES + dataBytes);
  file.write('RIFF', 0);
  file.writeUInt32LE(HEADER_BYTES - 8 + dataBytes, 4);
  file.write('WAVEfmt ', 8);
  file.writeUInt32LE(16, 16);
  file.writeUInt16LE(1, 20);
  file.writeUInt16LE(CHANNELS, 22);
  file.writeUInt32LE(SAMPLE_RATE, 24);
  file.writeUInt32LE(SAMPLE_RATE * frameBytes, 28);
  file.writeUInt16LE(frameBytes, 32);
  file.writeUInt16LE(BYTES_PER_SAMPLE * 8, 34);
  file.write('data', 36);
  file.writeUInt32LE(dataBytes, 40);
  return file;
}

/** A chunk of a RIFF file: its name, its length and its content, padded to an even length. */
function chunk(id: string, content: Buffer): Buffer {
  const header = Buffer.alloc(8);
  header.write(id, 0);
  header.writeUInt32LE(content.length, 4);
  return Buffer.concat([header, content, Buffer.alloc(content.length % 2)]);
}

/** One second of silence with these tags. */
export function taggedWav(tags: {
  readonly title: string;
  readonly artist: string;
  readonly album: string;
}): Buffer {
  const text = (id: string, value: string) => chunk(id, Buffer.from(`${value}\0`));
  const list = chunk(
    'LIST',
    Buffer.concat([
      Buffer.from('INFO'),
      text('INAM', tags.title),
      text('IART', tags.artist),
      text('IPRD', tags.album),
    ]),
  );
  const file = Buffer.concat([silentWav(1), list]);
  file.writeUInt32LE(file.length - 8, 4);
  return file;
}

/** A FLAC file that says it lasts this long, without the audio. */
export function claimedFlac(seconds: number): Buffer {
  const header = Buffer.from([0x66, 0x4c, 0x61, 0x43, 0x80, 0, 0, 34]);
  const info = Buffer.alloc(34);
  info.writeUInt16BE(4096, 0);
  info.writeUInt16BE(4096, 2);
  // Sample rate (20 bits), channels - 1 (3), bits per sample - 1 (5) and samples (36).
  const format =
    (BigInt(SAMPLE_RATE) << 44n) |
    (BigInt(CHANNELS - 1) << 41n) |
    (BigInt(BYTES_PER_SAMPLE * 8 - 1) << 36n) |
    BigInt(seconds * SAMPLE_RATE);
  info.writeBigUInt64BE(format, 10);
  return Buffer.concat([header, info]);
}

const ATRAC3 = 0x0270;
const LP2_BLOCK_BYTES = 384;

/** A short WAV that is already encoded in LP2, with meaningless audio. */
export function lp2Wav(): Buffer {
  const format = Buffer.alloc(32);
  format.writeUInt16LE(ATRAC3, 0);
  format.writeUInt16LE(CHANNELS, 2);
  format.writeUInt32LE(SAMPLE_RATE, 4);
  format.writeUInt16LE(LP2_BLOCK_BYTES, 12);
  const content = Buffer.concat([
    Buffer.from('WAVE'),
    chunk('fmt ', format),
    chunk('data', Buffer.alloc(LP2_BLOCK_BYTES * 50, 0xab)),
  ]);
  return chunk('RIFF', content);
}
