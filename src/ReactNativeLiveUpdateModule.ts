import { NativeModule, requireNativeModule } from 'expo';

import { ReactNativeLiveUpdateModuleEvents } from './ReactNativeLiveUpdate.types';

declare class ReactNativeLiveUpdateModule extends NativeModule<ReactNativeLiveUpdateModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<ReactNativeLiveUpdateModule>('ReactNativeLiveUpdate');
