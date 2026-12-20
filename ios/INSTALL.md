# Install Clue Night on an iPad

The web app stays in the repository root. The iPad app is the Xcode project in `ios/ClueNight`.

A free Apple ID can install this build from Xcode. It does not go through the App Store. That local install lasts 7 days. After that, open the project on the Mac and run it again.

## On the Mac

1. Install Xcode from the Mac App Store if it is not already installed.
2. Connect the iPad to the Mac with a cable, or pair it on the same Wi-Fi.
3. Open `ios/ClueNight/ClueNight.xcodeproj` in Xcode.
4. Open Xcode Settings, then Accounts, and sign in with an Apple ID.
5. Select the ClueNight target, open Signing & Capabilities, and choose that Apple ID team.
6. Choose the iPad as the run destination and press Run.

## On the iPad

1. If iPadOS asks, turn on Developer Mode in Settings, Privacy & Security, then restart the iPad.
2. If the app is blocked, trust the Apple ID in Settings, General, VPN & Device Management.

The app keeps its clue packs on the iPad and does not need a network after it is installed.
