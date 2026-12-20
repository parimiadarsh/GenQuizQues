# Clue Night

This repository has three separate apps. They share the same games and the same play rules, and each app has its own folder.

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
