import Foundation
import SwiftUI

final class GameStore: ObservableObject {
    @Published var session = Session() {
        didSet { save() }
    }

    private let key = "clue-night-ipad-session"

    init() {
        if let data = UserDefaults.standard.data(forKey: key),
           let saved = try? JSONDecoder().decode(Session.self, from: data) {
            let known = Set(PackLoader.pictures.map(\.id))
            if saved.gameID == .pictureClues && saved.deck.contains(where: { !known.contains($0) }) {
                session = Session()
                UserDefaults.standard.removeObject(forKey: key)
            } else {
                session = saved
            }
        }
    }

    var itemID: String? {
        guard session.deck.indices.contains(session.roundIndex) else { return nil }
        return session.deck[session.roundIndex]
    }

    var totalSteps: Int {
        guard let game = session.gameID, let itemID else { return 1 }
        return PackLoader.totalSteps(game: game, id: itemID, pictureBits: session.pictureReveal == .bits)
    }

    var worth: Int {
        guard let game = session.gameID else { return 1 }
        return points(game: game, reveal: session.pictureReveal, shown: session.stepsShown, total: totalSteps)
    }

    var canAdvance: Bool {
        guard let game = session.gameID, session.phase == .clue else { return false }
        return isProgressive(game) && session.stepsShown < totalSteps
    }

    func openSetup(_ game: GameID) {
        var next = Session()
        next.screen = .setup
        next.gameID = game
        next.rounds = min(5, PackLoader.ids(for: game).count)
        session = next
    }

    func startGame() {
        guard let game = session.gameID else { return }
        let ids = Array(PackLoader.ids(for: game).shuffled().prefix(session.rounds))
        session.screen = .play
        session.deck = ids
        session.roundIndex = 0
        session.stepsShown = 1
        session.hintShown = false
        session.phase = .clue
        session.scores = Scores()
        session.upNext = .a
        session.lastPoints = 0
        session.lastSide = nil
    }

    func submitGuess(_ guess: String) -> Bool {
        guard session.phase == .clue, let game = session.gameID, let itemID else { return false }
        let answer = PackLoader.answer(game: game, id: itemID)
        guard Answers.match(guess, answer) else { return false }
        award(session.teamMode == .teams ? session.upNext : .group)
        return true
    }

    func award(_ side: Side) {
        session.scores[side] += worth
        session.lastPoints = worth
        session.lastSide = side
        session.phase = .answer
    }

    func reveal() {
        session.phase = .answer
        session.lastPoints = 0
        session.lastSide = nil
    }

    func skip() {
        advance(keepAward: false)
    }

    func nextRound() {
        advance(keepAward: true)
    }

    func goHome() {
        session = Session()
        UserDefaults.standard.removeObject(forKey: key)
    }

    func sideName(_ side: Side) -> String {
        switch side {
        case .a: return session.teamA
        case .b: return session.teamB
        case .group: return "The group"
        }
    }

    private func advance(keepAward: Bool) {
        let nextIndex = session.roundIndex + 1
        if nextIndex >= session.deck.count {
            session.screen = .results
        } else {
            session.roundIndex = nextIndex
            session.screen = .play
        }
        session.stepsShown = 1
        session.hintShown = false
        session.phase = .clue
        if session.teamMode == .teams {
            session.upNext = session.upNext == .a ? .b : .a
        }
        if !keepAward {
            session.lastPoints = 0
            session.lastSide = nil
        }
    }

    private func isProgressive(_ game: GameID) -> Bool {
        if game == .pictureClues { return session.pictureReveal == .bits }
        return game == .whoAmI || game == .twentyQuestions || game == .dumbCharades
    }

    private func points(game: GameID, reveal: PictureReveal, shown: Int, total: Int) -> Int {
        let progressive = game == .pictureClues ? reveal == .bits : (game == .whoAmI || game == .twentyQuestions || game == .dumbCharades)
        if !progressive { return 1 }
        let safeShown = max(1, shown)
        let safeTotal = max(1, total)
        if safeTotal <= 3 { return max(1, safeTotal - safeShown + 1) }
        let band = Int(ceil(Double(safeShown) / Double(safeTotal) * 3))
        return max(1, 4 - band)
    }

    private func save() {
        if let data = try? JSONEncoder().encode(session) {
            UserDefaults.standard.set(data, forKey: key)
        }
    }
}
