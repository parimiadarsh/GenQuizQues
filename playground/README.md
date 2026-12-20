# Clue Night Swift Playground app

This folder is only the Swift Playground version. The browser game is in `../web`. The Xcode project is in `../swift`.

Everyone sees the clue, then types or speaks the answer on the same screen. A correct answer scores automatically. Clues keep coming until someone taps End. The clue text comes from the shared packs. Swift Playground needs those files inside this package, so `scripts/sync-packs.py` copies `packs/` into `ClueNight.swiftpm/Packs`.

Swift Playground cannot open the Xcode project. It can open `ClueNight.swiftpm`.

## Run it on the iPad

1. Install Swift Playground from the App Store. It needs iPadOS 18 or later.
2. Put `ClueNight.swiftpm` on the iPad, from GitHub in the Files app, AirDrop, or iCloud Drive.
3. In Files, move `ClueNight.swiftpm` to On My iPad. Opening it from Downloads can stop the app from installing.
4. Open `ClueNight.swiftpm` in Swift Playground.
5. Tap Run. If it still fails, tap Delete App Data & Restart.

The game runs on that iPad from Swift Playground. It does not install a separate Home Screen app, and it does not use the App Store.
