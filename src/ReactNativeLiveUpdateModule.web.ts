import { registerWebModule, NativeModule } from 'expo';

import { ReactNativeLiveUpdateModuleEvents } from './ReactNativeLiveUpdate.types';

class ReactNativeLiveUpdateModule extends NativeModule<ReactNativeLiveUpdateModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
}

export default registerWebModule(ReactNativeLiveUpdateModule, 'ReactNativeLiveUpdateModule');
