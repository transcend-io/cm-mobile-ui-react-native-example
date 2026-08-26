import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { useConsent, useConsentUI } from '@transcend-io/cm-mobile-ui-react-native';

export function FloatingButton() {
  const { bottom } = useSafeAreaInsets();
  const { isReady } = useConsent();
  const { showConsentManager } = useConsentUI();

  if (!isReady) {
    return null;
  }

  return (
    <>
      <Pressable
        onPress={() => showConsentManager()}
        style={[
          styles.button,
          {
            right: 16,
            bottom: bottom + 16,
            width: 56,
            height: 56,
            borderRadius: 28,
          },
        ]}
        accessibilityRole="button"
      >
        <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
          <Path
            d="M7 11V8a5 5 0 0110 0v3"
            stroke="#fff"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M5 11h14v10H5z"
            stroke="#fff"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </Pressable>
    </>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    backgroundColor: '#7928CA',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },
});
