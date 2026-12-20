import SwiftUI

struct PlayView: View {
    @EnvironmentObject private var store: GameStore
    @StateObject private var speech = SpeechListener()
    @State private var guess = ""
    @State private var missed = false

    var body: some View {
        VStack(spacing: 0) {
            HStack(alignment: .top) {
                Button("End") { store.goHome() }
                Spacer()
                VStack(spacing: 4) {
                    Text((store.session.gameID?.name ?? "").uppercased())
                        .font(.caption.weight(.semibold))
                        .tracking(2)
                        .foregroundStyle(Color(red: 0.94, green: 0.71, blue: 0.16))
                    Text("Round \(store.session.roundIndex + 1) of \(store.session.deck.count)")
                }
                Spacer()
                Text(scoreLine).font(.headline)
            }
            .padding(.horizontal, 24)
            .padding(.top, 16)

            if store.session.teamMode == .teams && store.session.phase == .clue {
                Text("\(store.sideName(store.session.upNext)) answers this round.")
                    .padding(.top, 8)
            }

            ScrollView {
                VStack(alignment: .leading, spacing: 16) {
                    if let game = store.session.gameID, let itemID = store.itemID {
                        ClueStage(game: game, itemID: itemID, session: store.session)
                        if store.session.phase == .clue && store.session.hintShown {
                            Text("Hint: \(PackLoader.hint(game: game, id: itemID))")
                                .padding(12)
                                .frame(maxWidth: .infinity, alignment: .leading)
                                .background(Color(red: 0.24, green: 0.19, blue: 0.09))
                                .clipShape(RoundedRectangle(cornerRadius: 14))
                        }
                        if store.session.phase == .clue {
                            Text("This clue is worth \(store.worth) \(store.worth == 1 ? "point" : "points").")
                            answerForm
                        }
                        if store.session.phase == .answer {
                            VStack(alignment: .leading, spacing: 8) {
                                Text("ANSWER")
                                    .font(.caption.weight(.semibold))
                                    .tracking(2)
                                    .foregroundStyle(Color(red: 0.94, green: 0.71, blue: 0.16))
                                Text(PackLoader.answer(game: game, id: itemID))
                                    .font(.system(size: 36, weight: .semibold, design: .serif))
                                if let side = store.session.lastSide {
                                    Text("\(store.sideName(side)) scored \(store.session.lastPoints).")
                                } else {
                                    Text("No points this round.")
                                }
                            }
                            .padding(18)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .background(Color(red: 0.14, green: 0.20, blue: 0.15))
                            .clipShape(RoundedRectangle(cornerRadius: 18))
                        }
                    }
                }
                .padding(24)
            }

            playBar
        }
        .onChange(of: store.session.roundIndex) { _, _ in
            resetGuess()
        }
        .onChange(of: store.session.screen) { _, _ in
            resetGuess()
        }
        .onDisappear {
            speech.stop()
        }
    }

    private var answerForm: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text("Type or speak the answer").font(.headline)
            HStack(spacing: 10) {
                TextField("Your answer", text: Binding(
                    get: { guess },
                    set: { guess = $0; missed = false }
                ))
                    .textFieldStyle(.roundedBorder)
                    .textInputAutocapitalization(.never)
                    .autocorrectionDisabled()
                    .onSubmit { check() }
                Button(speech.listening ? "Stop" : "Speak") {
                    speech.toggle { spoken in
                        guess = spoken
                        check(spoken)
                    }
                }
                .buttonStyle(HostButton())
                Button("Check") { check() }
                    .buttonStyle(GoldButton())
            }
            if !speech.note.isEmpty {
                Text(speech.note)
                    .foregroundStyle(Color(red: 0.95, green: 0.90, blue: 0.81))
            }
            if missed {
                Text("Not yet. Try again, ask for a hint, or show the answer.")
                    .foregroundStyle(Color(red: 0.94, green: 0.71, blue: 0.16))
            }
        }
        .padding(18)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Color(red: 0.16, green: 0.13, blue: 0.09))
        .clipShape(RoundedRectangle(cornerRadius: 18))
    }

    private var scoreLine: String {
        if store.session.teamMode == .teams {
            return "\(store.session.teamA) \(store.session.scores.a) · \(store.session.teamB) \(store.session.scores.b)"
        }
        return "Score \(store.session.scores.group)"
    }

    private var playBar: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 10) {
                if store.session.phase == .clue {
                    if store.canAdvance {
                        Button(nextLabel) { store.session.stepsShown += 1 }
                            .buttonStyle(HostButton())
                    }
                    if store.session.gameID == .pictureClues && store.session.pictureReveal == .bits && store.session.stepsShown < store.totalSteps {
                        Button("Show whole picture") { store.session.stepsShown = store.totalSteps }
                            .buttonStyle(HostButton())
                    }
                    Button("Hint") { store.session.hintShown = true }
                        .buttonStyle(HostButton())
                        .disabled(store.session.hintShown)
                    Button("Show answer") { store.reveal() }.buttonStyle(HostButton())
                    Button("Skip") { store.skip() }.buttonStyle(HostButton())
                } else {
                    Button(store.session.roundIndex + 1 >= store.session.deck.count ? "See results" : "Next round") {
                        store.nextRound()
                    }
                    .buttonStyle(GoldButton())
                }
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 12)
        }
        .background(Color(red: 0.11, green: 0.08, blue: 0.05).opacity(0.96))
    }

    private var nextLabel: String {
        switch store.session.gameID {
        case .pictureClues: return "Next bit"
        case .dumbCharades: return "Next still"
        default: return "Next clue"
        }
    }

    private func check(_ value: String? = nil) {
        let text = value ?? guess
        if store.submitGuess(text) {
            missed = false
            speech.stop()
        } else {
            missed = true
        }
    }

    private func resetGuess() {
        guess = ""
        missed = false
        speech.stop()
        speech.note = ""
    }
}

struct HostButton: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .padding(.horizontal, 16)
            .padding(.vertical, 12)
            .background(Color(red: 0.23, green: 0.18, blue: 0.13))
            .clipShape(Capsule())
            .opacity(configuration.isPressed ? 0.8 : 1)
    }
}

struct ResultsView: View {
    @EnvironmentObject private var store: GameStore

    var body: some View {
        VStack(alignment: .leading, spacing: 16) {
            Text("RESULTS")
                .font(.caption.weight(.semibold))
                .tracking(2)
                .foregroundStyle(Color(red: 0.94, green: 0.71, blue: 0.16))
            Text(store.session.gameID?.name ?? "Game over")
                .font(.system(size: 44, weight: .semibold, design: .serif))
            VStack(alignment: .leading, spacing: 8) {
                if store.session.teamMode == .teams {
                    Text("\(store.session.teamA): \(store.session.scores.a)")
                    Text("\(store.session.teamB): \(store.session.scores.b)")
                } else {
                    Text("The group: \(store.session.scores.group)")
                }
            }
            .font(.title)
            .padding(18)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(Color(red: 0.16, green: 0.13, blue: 0.09))
            .clipShape(RoundedRectangle(cornerRadius: 18))

            Button("Play again") {
                if let game = store.session.gameID { store.openSetup(game) }
            }
            .buttonStyle(GoldButton())
            Button("Choose another game") { store.goHome() }
            Spacer()
        }
        .padding(28)
    }
}
