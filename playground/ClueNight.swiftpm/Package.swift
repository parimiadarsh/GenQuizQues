// swift-tools-version: 5.9

import PackageDescription
import AppleProductTypes

let package = Package(
    name: "ClueNight",
    platforms: [
        .iOS("17.0")
    ],
    products: [
        .iOSApplication(
            name: "ClueNight",
            targets: ["AppModule"],
            bundleIdentifier: "com.cluenight.playground",
            displayVersion: "1.0",
            bundleVersion: "1",
            appIcon: .asset("AppIcon"),
            accentColor: .asset("AccentColor"),
            supportedDeviceFamilies: [
                .pad,
                .phone
            ],
            supportedInterfaceOrientations: [
                .portrait,
                .landscapeRight,
                .landscapeLeft,
                .portraitUpsideDown(.when(deviceFamilies: [.pad]))
            ],
            capabilities: [
                .microphone(purposeString: "Clue Night uses the microphone so players can speak an answer."),
                .speechRecognition(purposeString: "Clue Night uses speech recognition to check a spoken answer.")
            ]
        )
    ],
    targets: [
        .executableTarget(
            name: "AppModule",
            path: ".",
            resources: [
                .copy("Packs")
            ]
        )
    ]
)
