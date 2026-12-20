# Clue Night

This repository has three separate apps. They share the same games, the same play rules, and the same clue packs in [`packs/`](packs/). Each app has its own folder.

Clues keep coming until someone taps End. Picture clues show the whole picture. On every platform, players type or speak the answer on the clue screen.

## Web app

Folder: [`web/`](web/)

The shared-screen browser game.

```bash
cd web
npm install
npm run dev
```

## Swift iPad app

Folder: [`swift/`](swift/)

The native SwiftUI Xcode project. Open `swift/ClueNight/ClueNight.xcodeproj` in Xcode on a Mac. Install steps are in [`swift/INSTALL.md`](swift/INSTALL.md).

## Swift Playground app

Folder: [`playground/`](playground/)

The iPad app that Swift Playground can open without a Mac. Open `playground/ClueNight.swiftpm` in Swift Playground. Steps are in [`playground/README.md`](playground/README.md).
