import { requireNativeView } from 'expo';
import * as React from 'react';

import { ReactNativeLiveUpdateViewProps } from './ReactNativeLiveUpdate.types';

const NativeView: React.ComponentType<ReactNativeLiveUpdateViewProps> =
  requireNativeView('ReactNativeLiveUpdate');

export default function ReactNativeLiveUpdateView(props: ReactNativeLiveUpdateViewProps) {
  return <NativeView {...props} />;
}
