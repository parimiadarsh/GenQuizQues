import Foundation

enum Answers {
    static func match(_ guess: String, _ answer: String) -> Bool {
        let typed = normalize(guess)
        return !typed.isEmpty && typed == normalize(answer)
    }

    static func normalize(_ value: String) -> String {
        let folded = value
            .lowercased()
            .folding(options: .diacriticInsensitive, locale: Locale(identifier: "en_US"))
            .replacingOccurrences(of: "&", with: " and ")
        let spaced = folded.unicodeScalars.map { scalar -> Character in
            CharacterSet.alphanumerics.contains(scalar) ? Character(scalar) : " "
        }
        return String(spaced)
            .split(separator: " ")
            .map(String.init)
            .filter { !["a", "an", "the"].contains($0) }
            .joined()
    }
}
