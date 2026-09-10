import { StyleSheet, Text, View } from 'react-native';

export function ArchitectureBadge() {
  const fabricEnabled =
    (globalThis as typeof globalThis & { nativeFabricUIManager?: unknown })
      .nativeFabricUIManager != null;
  const architecture = fabricEnabled ? 'New' : 'Legacy';

  return (
    <View
      accessibilityLabel={`${architecture} Architecture`}
      style={styles.architectureBadge}
    >
      <Text style={styles.badgeText}>{architecture}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  architectureBadge: {
    backgroundColor: '#123524',
    borderColor: '#31c48d',
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
});
