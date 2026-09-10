import { useConsent, useConsentUI } from '@transcend-io/cm-mobile-ui-react-native';
import { Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

export function FloatingButton() {
  const { bottom } = useSafeAreaInsets();
  const { isReady } = useConsent();
  const { showConsentManager } = useConsentUI();

  if (!isReady) {
    return null;
  }

  return (
    <Pressable
      accessibilityRole="button"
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
    >
      <Svg fill="none" height={20} viewBox="0 0 24 24" width={20}>
        <Path
          d="M7 11V8a5 5 0 0110 0v3"
          stroke="#fff"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
        />
        <Path
          d="M5 11h14v10H5z"
          stroke="#fff"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
        />
      </Svg>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: '#7928CA',
    elevation: 6,
    justifyContent: 'center',
    position: 'absolute',
  },
});
