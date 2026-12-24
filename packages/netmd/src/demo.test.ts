import { describe, expect, it } from 'vitest';

import { listContent } from './content';
import { demoDevice, type DemoDisc } from './demo';
import { rewriteDiscGroups } from './commands';
import { NetMdInterface } from './interface';
import { NetMdTransport } from './transport';

const noSleep = { sleep: () => Promise.resolve() };

async function connect(disc?: DemoDisc) {
  const transport = new NetMdTransport(demoDevice(disc), noSleep);
  await transport.init();
  return new NetMdInterface(transport, noSleep);
}

describe('demoDevice', () => {
  it('refuses to erase a track of the grouped disc', async () => {
    const md = await connect();
    await expect(md.eraseTrack(0)).rejects.toThrow(/Rejected/u);
  });

  it('holds a blank, write-protected disc', async () => {
    const md = await connect('blank');
    expect(await md.isDiscPresent()).toBe(true);
    expect(await listContent(md)).toMatchObject({
      title: '',
      fullWidthTitle: '',
      trackCount: 0,
      writeProtected: true,
      groups: [],
    });
    await expect(md.eraseTrack(0)).rejects.toThrow(/Rejected/u);
  });

  it('holds a disc that is blank once every track was erased', async () => {
    const md = await connect('erasable');
    const before = await listContent(md);
    expect(before.trackCount).toBe(60);
    for (let track = 59; track > 0; track--) await md.eraseTrack(track);
    expect((await listContent(md)).trackCount).toBe(60);
    await md.eraseTrack(0);
    await rewriteDiscGroups(md, { ...before, trackCount: 0, groups: [] });
    expect(await listContent(md)).toMatchObject({
      trackCount: 0,
      writeProtected: false,
      groups: [],
    });
  });
});
