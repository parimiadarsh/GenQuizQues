import Foundation

enum PackLoader {
    static let trivia: [TriviaItem] = load("trivia")
    static let riddles: [RiddleItem] = load("riddles")
    static let whoAmI: [WhoAmIItem] = load("whoAmI")
    static let wordClues: [WordClueItem] = load("wordClues")
    static let twenty: [TwentyItem] = load("twenty")
    static let charades: [CharadeItem] = load("charades")
    static let pictures: [PictureItem] = load("pictures")

    static func ids(for game: GameID) -> [String] {
        switch game {
        case .trivia: return trivia.map(\.id)
        case .riddles: return riddles.map(\.id)
        case .whoAmI: return whoAmI.map(\.id)
        case .wordClues: return wordClues.map(\.id)
        case .twentyQuestions: return twenty.map(\.id)
        case .dumbCharades: return charades.map(\.id)
        case .pictureClues: return pictures.map(\.id)
        }
    }

    static func answer(game: GameID, id: String) -> String {
        switch game {
        case .trivia: return trivia.first { $0.id == id }?.answer ?? ""
        case .riddles: return riddles.first { $0.id == id }?.answer ?? ""
        case .whoAmI: return whoAmI.first { $0.id == id }?.answer ?? ""
        case .wordClues: return wordClues.first { $0.id == id }?.answer ?? ""
        case .twentyQuestions: return twenty.first { $0.id == id }?.answer ?? ""
        case .dumbCharades: return charades.first { $0.id == id }?.answer ?? ""
        case .pictureClues: return pictures.first { $0.id == id }?.answer ?? ""
        }
    }

    static func hint(game: GameID, id: String) -> String {
        switch game {
        case .trivia: return trivia.first { $0.id == id }?.hint ?? ""
        case .riddles: return riddles.first { $0.id == id }?.hint ?? ""
        case .whoAmI: return whoAmI.first { $0.id == id }?.hint ?? ""
        case .wordClues: return wordClues.first { $0.id == id }?.hint ?? ""
        case .twentyQuestions: return twenty.first { $0.id == id }?.hint ?? ""
        case .dumbCharades: return charades.first { $0.id == id }?.hint ?? ""
        case .pictureClues: return pictures.first { $0.id == id }?.hint ?? ""
        }
    }

    static func totalSteps(game: GameID, id: String, pictureBits: Bool) -> Int {
        switch game {
        case .whoAmI: return whoAmI.first { $0.id == id }?.clues.count ?? 1
        case .twentyQuestions: return twenty.first { $0.id == id }?.clues.count ?? 1
        case .dumbCharades: return 3
        case .pictureClues: return pictureBits ? (pictures.first { $0.id == id }?.bitCount ?? 1) : 1
        default: return 1
        }
    }

    private static func load<T: Decodable>(_ name: String) -> [T] {
        let url = Bundle.module.url(forResource: name, withExtension: "json", subdirectory: "Resources")
            ?? Bundle.module.url(forResource: name, withExtension: "json")
        guard let url, let data = try? Data(contentsOf: url) else { return [] }
        return (try? JSONDecoder().decode([T].self, from: data)) ?? []
    }
}
