import { WebView } from 'react-native-webview';

export const Viewer = () => (
  <WebView
    source={{ uri: 'file:///android_asset/viewer.html' }}
    allowFileAccessFromFileURLs={true}
    allowUniversalAccessFromFileURLs
  />
);

export const Remote = () => <WebView source={{ uri: 'https://example.com' }} allowUniversalAccessFromFileURLs={false} />;
const allowFileAccessFromFileURLs = false;
