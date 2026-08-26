import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ConsentProvider } from '@transcend-io/cm-mobile-ui-react-native';
import { FloatingButton } from './components/FloatingButton';
import { DemoStore } from './screens/Demostore';

export default function App() {
  return (
    <SafeAreaProvider>
      <ConsentProvider
        config={{
          bundleId: 'BUNDLE_ID_HERE',
          mobileAppId: 'MOBILE_APP_ID_HERE',
          isTest: true,
          // token: 'TOKEN_HERE'
        }}
        onError={(error) => {
          console.error(`[ConsentSDK] ${error.code}`, error.message);
        }}
      >
        <DemoStore />
        <FloatingButton />
      </ConsentProvider>
    </SafeAreaProvider>
  );
}
