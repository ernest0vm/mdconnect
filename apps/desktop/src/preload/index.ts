import type { Song } from '@mdconnect/core';
import { contextBridge, ipcRenderer, type IpcRendererEvent } from 'electron';

import type { MdconnectBridge } from '../shared/bridge';
import {
  desktopOsFrom,
  IPC,
  type AppearancePayload,
  type ChooseDeviceRequestPayload,
  type RecordingFilePayload,
  type RecordingFolderPayload,
} from '../shared/ipc';

let appearance = ipcRenderer.sendSync(IPC.appearanceGet) as AppearancePayload;
const appearanceListeners = new Set<(signals: AppearancePayload) => void>();

ipcRenderer.on(IPC.appearanceChanged, (_event, payload: AppearancePayload) => {
  appearance = payload;
  for (const listener of appearanceListeners) listener(payload);
});

const bridge: MdconnectBridge = {
  os: desktopOsFrom(process.platform),
  languages: ipcRenderer.sendSync(IPC.languagesGet) as string[],
  usb: {
    onChooseDevice(callback) {
      const listener = (_event: IpcRendererEvent, request: ChooseDeviceRequestPayload) => {
        callback(request);
      };
      ipcRenderer.on(IPC.chooseDevice, listener);
      return () => {
        ipcRenderer.removeListener(IPC.chooseDevice, listener);
      };
    },
    respondChooseDevice(requestId, deviceId) {
      ipcRenderer.send(IPC.deviceChosen, { requestId, deviceId });
    },
  },
  recordings: {
    chooseFolder: (title) =>
      ipcRenderer.invoke(
        IPC.recordingsChooseFolder,
        title,
      ) as Promise<RecordingFolderPayload | null>,
    create: (folderId, fileName) =>
      ipcRenderer.invoke(IPC.recordingsCreate, folderId, fileName) as Promise<RecordingFilePayload>,
    append: (fileId, bytes) =>
      ipcRenderer.invoke(IPC.recordingsAppend, fileId, bytes) as Promise<void>,
    finish: (fileId) => ipcRenderer.invoke(IPC.recordingsFinish, fileId) as Promise<void>,
    discard: (fileId) => ipcRenderer.invoke(IPC.recordingsDiscard, fileId) as Promise<void>,
  },
  recognition: {
    shazam: (signature) =>
      ipcRenderer.invoke(IPC.recognitionShazam, signature) as Promise<Song | null>,
  },
  appearance: {
    get: () => appearance,
    onChange(callback) {
      appearanceListeners.add(callback);
      return () => {
        appearanceListeners.delete(callback);
      };
    },
  },
};

contextBridge.exposeInMainWorld('mdconnect', bridge);
