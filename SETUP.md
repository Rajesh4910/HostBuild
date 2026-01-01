# WorkRide React Native (Expo) - Fixed Build

This package includes fixes for common Metro bundling/runtime issues seen in the shared project:
- Normalized “smart quotes” (curly quotes) to plain ASCII in TS/TSX screens.
- Added missing React Navigation Android dependency: @react-native-masked-view/masked-view.
- Added @expo/metro-runtime and expo-router dependencies to avoid Metro resolver errors.

## Quick start (Windows)
1. Install dependencies (recommended with Expo to ensure SDK-compatible versions):
   ```powershell
   npm install
   npx expo install --fix
   ```

2. Start Metro:
   ```powershell
   npx expo start --clear --lan
   ```

3. Open Expo Go on the emulator and enter the `exp://...` URL.

## If you still see a red screen
Capture Metro logs:
```powershell
npx expo start --clear --lan > metro.log 2>&1
```
Then search:
```powershell
Select-String -Path .\metro.log -Pattern "SyntaxError|TransformError|Unexpected token|invalid expression|expected in property initialization" -Context 2,12
```
