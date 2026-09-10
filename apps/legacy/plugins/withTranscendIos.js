const { withDangerousMod } = require('expo/config-plugins');
const fs = require('fs');
const path = require('path');

const TRANSCEND_REQUIRE = `transcend_pkg = File.dirname(
  \`node --print "require.resolve('@transcend-io/cm-mobile-ui-react-native/package.json')"\`
)
require File.join(transcend_pkg, 'setup-scripts/ios/embed_transcend_headless_framework')
`;

const EMBED_CALL =
  '    TranscendConsentUiReactNative::Ios.embed_headless_framework!(installer)';

function withTranscendIos(config) {
  return withDangerousMod(config, [
    'ios',
    async (config) => {
      const podfilePath = path.join(
        config.modRequest.platformProjectRoot,
        'Podfile',
      );
      let podfile = fs.readFileSync(podfilePath, 'utf8');

      if (!podfile.includes('embed_transcend_headless_framework')) {
        if (podfile.includes("require 'json'")) {
          podfile = podfile.replace(
            "require 'json'",
            `${TRANSCEND_REQUIRE}\nrequire 'json'`,
          );
        } else {
          podfile = `${TRANSCEND_REQUIRE}\n${podfile}`;
        }
      }

      if (!podfile.includes('embed_headless_framework!')) {
        const expoPatchBlock = `    begin
      expo_patch_react_imports!(installer)
    rescue => e
      Pod::UI.warn e
    end`;
        if (podfile.includes(expoPatchBlock)) {
          podfile = podfile.replace(
            expoPatchBlock,
            `${expoPatchBlock}\n${EMBED_CALL}`,
          );
        } else {
          throw new Error(
            'Could not find a post_integrate hook to attach the Transcend embed step',
          );
        }
      }

      fs.writeFileSync(podfilePath, podfile);
      return config;
    },
  ]);
}

module.exports = withTranscendIos;
