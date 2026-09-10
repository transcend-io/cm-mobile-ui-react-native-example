const fs = require('fs');
const path = require('path');

function patchExpoDevMenu() {
  const file = path.join(
    path.dirname(require.resolve('expo-dev-menu/package.json')),
    'ios/DevMenuViewController.swift',
  );
  const source = fs.readFileSync(file, 'utf8');
  const needle = '    let isSimulator = TARGET_IPHONE_SIMULATOR > 0';
  const replacement = `    #if targetEnvironment(simulator)
    let isSimulator = true
    #else
    let isSimulator = false
    #endif`;
  if (!source.includes(needle)) {
    return;
  }
  fs.writeFileSync(file, source.replace(needle, replacement));
  console.log('Patched expo-dev-menu for Xcode 26 (TARGET_IPHONE_SIMULATOR).');
}

function patchReactModuleInfo() {
  const file = path.join(
    path.dirname(
      require.resolve('@transcend-io/cm-mobile-ui-react-native/package.json'),
    ),
    'android/src/main/java/com/transcendconsentuireactnative/TranscendConsentUiReactNativePackage.kt',
  );
  const source = fs.readFileSync(file, 'utf8');
  const needle = `      TranscendConsentUiReactNativeModule.NAME to ReactModuleInfo(
        name = TranscendConsentUiReactNativeModule.NAME,
        className = TranscendConsentUiReactNativeModule.NAME,
        canOverrideExistingModule = false,
        needsEagerInit = false,
        isCxxModule = false,
        isTurboModule = true
      )`;
  const replacement = `      TranscendConsentUiReactNativeModule.NAME to ReactModuleInfo(
        TranscendConsentUiReactNativeModule.NAME,
        TranscendConsentUiReactNativeModule.NAME,
        false,
        false,
        false,
        false,
        true
      )`;
  if (!source.includes(needle)) {
    return;
  }
  fs.writeFileSync(file, source.replace(needle, replacement));
  console.log(
    'Patched TranscendConsentUiReactNativePackage for RN 0.75 ReactModuleInfo.',
  );
}

patchExpoDevMenu();
patchReactModuleInfo();
