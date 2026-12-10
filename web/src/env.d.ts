/// <reference types="svelte" />
/// <reference types="vite/client" />

// The plugin host injects `window.otools` at runtime. The npm SDK declares the
// full shape in `dist/otools-globals.d.ts`, but that file is not exposed through
// the package `exports` map, so re-declare the minimal surface this plugin uses.
// Keep signatures structurally compatible with `OToolsAPI` in otools-plugin-sdk.
interface ReleaseHubHostAPI {
  copyText?(text: string): void;
  showNotification?(body: string, clickFeatureCode?: string): void;
  deepLinks?: unknown;
  invokeNative?<T = unknown>(method: string, payload?: unknown): Promise<T>;
  setTempHostTheme?(theme: string, options?: { background?: string }): Promise<void>;
}

declare global {
  interface Window {
    otools?: ReleaseHubHostAPI;
  }
}

export {};
