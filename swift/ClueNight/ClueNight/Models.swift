import Foundation

enum GameID: String, Codable, CaseIterable, Identifiable {
    case trivia
    case riddles
    case whoAmI = "who-am-i"
    case wordClues = "word-clues"
    case twentyQuestions = "twenty-questions"
    case dumbCharades = "dumb-charades"
    case pictureClues = "picture-clues"

    var id: String { rawValue }

    var name: String {
        switch self {
        case .trivia: return "Trivia"
        case .riddles: return "Riddles"
        case .whoAmI: return "Who am I"
        case .wordClues: return "Word clues"
        case .twentyQuestions: return "20 Questions"
        case .dumbCharades: return "Dumb charades"
        case .pictureClues: return "Picture clues"
        }
    }

    var blurb: String {
        switch self {
        case .trivia: return "A category and a question. Type or speak the answer."
        case .riddles: return "One riddle. Ask for a hint if the room is stuck."
        case .whoAmI: return "Clues appear one at a time. Earlier guesses score more."
        case .wordClues: return "A cryptic line or a blank. Find the hidden word."
        case .twentyQuestions: return "Short clues, one after another. Guess whenever you like."
        case .dumbCharades: return "Three stills, each clearer than the last. Song or movie."
        case .pictureClues: return "A rebus. Read the whole picture. Categories stay shuffled."
        }
    }
}

enum TeamMode: String, Codable { case group, teams }
enum PictureReveal: String, Codable { case whole, bits }
enum Screen: String, Codable { case home, setup, play, results }
enum Side: String, Codable { case group, a, b }
enum PlayPhase: String, Codable { case clue, answer }

struct TriviaItem: Codable, Identifiable {
    let id: String
    let category: String
    let question: String
    let answer: String
    let hint: String
}

struct RiddleItem: Codable, Identifiable {
    let id: String
    let riddle: String
    let answer: String
    let hint: String
}

struct WhoAmIItem: Codable, Identifiable {
    let id: String
    let answer: String
    let clues: [String]
    let hint: String
}

struct WordClueItem: Codable, Identifiable {
    let id: String
    let clue: String
    let answer: String
    let hint: String
}

struct TwentyItem: Codable, Identifiable {
    let id: String
    let answer: String
    let topic: String
    let clues: [String]
    let hint: String
}

struct CharadeItem: Codable, Identifiable {
    let id: String
    let answer: String
    let kind: String
    let scene: String
    let hint: String
}

struct PicturePart: Codable {
    let image: String?
    let text: String?
}

struct PictureItem: Codable, Identifiable {
    let id: String
    let answer: String
    let category: String
    let hint: String
    let bitCount: Int
    let layout: String?
    let parts: [PicturePart]
}

struct Scores: Codable, Equatable {
    var group = 0
    var a = 0
    var b = 0

    subscript(side: Side) -> Int {
        get {
            switch side {
            case .group: return group
            case .a: return a
            case .b: return b
            }
        }
        set {
            switch side {
            case .group: group = newValue
            case .a: a = newValue
            case .b: b = newValue
            }
        }
    }
}

struct Session: Codable, Equatable {
    var screen: Screen = .home
    var gameID: GameID?
    var teamMode: TeamMode = .group
    var teamA = "Sun"
    var teamB = "Moon"
    var rounds = 5
    var pictureReveal: PictureReveal = .bits
    var deck: [String] = []
    var roundIndex = 0
    var stepsShown = 1
    var hintShown = false
    var phase: PlayPhase = .clue
    var scores = Scores()
    var upNext: Side = .a
    var lastPoints = 0
    var lastSide: Side?
}
