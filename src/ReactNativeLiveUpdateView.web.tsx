import * as React from 'react';

import { ReactNativeLiveUpdateViewProps } from './ReactNativeLiveUpdate.types';

export default function ReactNativeLiveUpdateView(props: ReactNativeLiveUpdateViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
