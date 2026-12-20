import SwiftUI

struct ClueStage: View {
    let game: GameID
    let itemID: String
    let session: Session

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            switch game {
            case .trivia:
                if let item = PackLoader.trivia.first(where: { $0.id == itemID }) {
                    eyebrow(item.category)
                    title(item.question)
                }
            case .riddles:
                if let item = PackLoader.riddles.first(where: { $0.id == itemID }) {
                    eyebrow("Riddle")
                    title(item.riddle)
                }
            case .whoAmI:
                if let item = PackLoader.whoAmI.first(where: { $0.id == itemID }) {
                    eyebrow("Clue \(session.stepsShown) of \(item.clues.count)")
                    ForEach(Array(item.clues.prefix(session.stepsShown).enumerated()), id: \.offset) { _, clue in
                        Text(clue).font(.title2)
                    }
                }
            case .wordClues:
                if let item = PackLoader.wordClues.first(where: { $0.id == itemID }) {
                    eyebrow("Word clue")
                    title(item.clue)
                }
            case .twentyQuestions:
                if let item = PackLoader.twenty.first(where: { $0.id == itemID }) {
                    eyebrow("\(item.topic) · clue \(session.stepsShown) of \(item.clues.count)")
                    ForEach(Array(item.clues.prefix(session.stepsShown).enumerated()), id: \.offset) { _, clue in
                        Text(clue).font(.title2)
                    }
                }
            case .dumbCharades:
                if let item = PackLoader.charades.first(where: { $0.id == itemID }) {
                    eyebrow("\(item.kind == "song" ? "Song" : "Movie") · still \(session.stepsShown) of 3")
                    CharadeStill(scene: item.scene, stage: session.stepsShown)
                        .frame(maxWidth: 640)
                        .frame(maxWidth: .infinity)
                }
            case .pictureClues:
                if let item = PackLoader.pictures.first(where: { $0.id == itemID }) {
                    let bits = session.pictureReveal == .whole ? item.bitCount : session.stepsShown
                    eyebrow(session.pictureReveal == .bits ? "Picture clue · bit \(session.stepsShown) of \(item.bitCount)" : "Picture clue")
                    PictureBoard(id: item.id, bitsShown: bits)
                }
            }
        }
        .padding(18)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(Color(red: 0.16, green: 0.13, blue: 0.09))
        .clipShape(RoundedRectangle(cornerRadius: 18))
    }

    private func eyebrow(_ text: String) -> some View {
        Text(text.uppercased())
            .font(.caption.weight(.semibold))
            .tracking(1.5)
            .foregroundStyle(Color(red: 0.94, green: 0.71, blue: 0.16))
    }

    private func title(_ text: String) -> some View {
        Text(text)
            .font(.system(size: 34, weight: .semibold, design: .serif))
    }
}
