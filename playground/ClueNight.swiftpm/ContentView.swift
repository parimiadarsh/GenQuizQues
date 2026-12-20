import SwiftUI

struct ContentView: View {
    @EnvironmentObject private var store: GameStore

    var body: some View {
        ZStack {
            Color(red: 0.11, green: 0.08, blue: 0.05).ignoresSafeArea()
            switch store.session.screen {
            case .home:
                HomeView()
            case .setup:
                SetupView()
            case .play:
                PlayView()
            case .results:
                ResultsView()
            }
        }
        .foregroundStyle(Color(red: 0.97, green: 0.95, blue: 0.89))
    }
}

struct HomeView: View {
    @EnvironmentObject private var store: GameStore

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                Text("SHARED-SCREEN PARTY GAME")
                    .font(.caption.weight(.semibold))
                    .tracking(2)
                    .foregroundStyle(Color(red: 0.94, green: 0.71, blue: 0.16))
                Text("Clue Night")
                    .font(.system(size: 52, weight: .semibold, design: .serif))
                Text("Pick a game. Everyone sees the clue, then types or speaks the answer. The score keeps itself.")
                    .font(.title3)
                    .foregroundStyle(Color(red: 0.95, green: 0.90, blue: 0.81))

                LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                    ForEach(GameID.allCases) { game in
                        Button {
                            store.openSetup(game)
                        } label: {
                            VStack(alignment: .leading, spacing: 8) {
                                Text(game.name).font(.title2.weight(.semibold))
                                Text(game.blurb).font(.body).foregroundStyle(Color(red: 0.90, green: 0.83, blue: 0.71))
                            }
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .padding(18)
                            .background(Color(red: 0.16, green: 0.13, blue: 0.09))
                            .clipShape(RoundedRectangle(cornerRadius: 18))
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
            .padding(28)
        }
    }
}

struct SetupView: View {
    @EnvironmentObject private var store: GameStore

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 18) {
                Button("Back") { store.goHome() }
                Text("SETUP")
                    .font(.caption.weight(.semibold))
                    .tracking(2)
                    .foregroundStyle(Color(red: 0.94, green: 0.71, blue: 0.16))
                Text(store.session.gameID?.name ?? "Game")
                    .font(.system(size: 44, weight: .semibold, design: .serif))

                panel("Who is playing?") {
                    HStack {
                        choice("One group", on: store.session.teamMode == .group) { store.session.teamMode = .group }
                        choice("Two teams", on: store.session.teamMode == .teams) { store.session.teamMode = .teams }
                    }
                    if store.session.teamMode == .teams {
                        TextField("Team one", text: $store.session.teamA)
                            .textFieldStyle(.roundedBorder)
                        TextField("Team two", text: $store.session.teamB)
                            .textFieldStyle(.roundedBorder)
                    }
                }

                panel("Rounds") {
                    HStack {
                        ForEach([5, 8, 10], id: \.self) { count in
                            if count <= PackLoader.ids(for: store.session.gameID ?? .trivia).count {
                                choice("\(count)", on: store.session.rounds == count) { store.session.rounds = count }
                            }
                        }
                    }
                }

                if store.session.gameID == .pictureClues {
                    panel("How should the picture appear?") {
                        HStack {
                            choice("Bit by bit", on: store.session.pictureReveal == .bits) { store.session.pictureReveal = .bits }
                            choice("Whole picture", on: store.session.pictureReveal == .whole) { store.session.pictureReveal = .whole }
                        }
                        Text("Categories are mixed. The next picture is dealt at random.")
                            .foregroundStyle(Color(red: 0.95, green: 0.90, blue: 0.81))
                    }
                }

                Button("Start") { store.startGame() }
                    .buttonStyle(GoldButton())
            }
            .padding(28)
            .frame(maxWidth: 720, alignment: .leading)
        }
    }

    private func panel<Content: View>(_ title: String, @ViewBuilder content: () -> Content) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            Text(title).font(.title2.weight(.semibold))
            content()
        }
        .padding(18)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Color(red: 0.16, green: 0.13, blue: 0.09))
        .clipShape(RoundedRectangle(cornerRadius: 18))
    }

    private func choice(_ title: String, on: Bool, action: @escaping () -> Void) -> some View {
        Button(title, action: action)
            .padding(.horizontal, 16)
            .padding(.vertical, 10)
            .background(on ? Color(red: 0.94, green: 0.71, blue: 0.16) : Color(red: 0.23, green: 0.18, blue: 0.13))
            .foregroundStyle(on ? Color.black : Color.white)
            .clipShape(Capsule())
    }
}

struct GoldButton: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.headline)
            .padding(.horizontal, 22)
            .padding(.vertical, 12)
            .background(Color(red: 0.94, green: 0.71, blue: 0.16))
            .foregroundStyle(.black)
            .clipShape(Capsule())
            .opacity(configuration.isPressed ? 0.8 : 1)
    }
}
