import { ConsentProvider } from '@transcend-io/cm-mobile-ui-react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { FloatingButton } from './components/FloatingButton';
import { DemoStore } from './screens/Demostore';

export function TranscendDemoApp() {
  return (
    <SafeAreaProvider>
      <ConsentProvider
        config={{
          bundleId: 'e622c065-89e6-4b3c-b31f-46428a1e7b86',
          mobileAppId: 'io.transcend.samplesdk',
          isTest: true,
          // token: 'TOKEN_HERE',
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
