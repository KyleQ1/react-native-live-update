// Reexport the native module. On web, it will be resolved to ReactNativeLiveUpdateModule.web.ts
// and on native platforms to ReactNativeLiveUpdateModule.ts
export { default } from './ReactNativeLiveUpdateModule';
export { default as ReactNativeLiveUpdateView } from './ReactNativeLiveUpdateView';
export * from  './ReactNativeLiveUpdate.types';
