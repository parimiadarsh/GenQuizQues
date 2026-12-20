import Foundation

enum Answers {
    private static let smallNumbers: [String: Int] = [
        "zero": 0, "one": 1, "two": 2, "three": 3, "four": 4,
        "five": 5, "six": 6, "seven": 7, "eight": 8, "nine": 9,
        "ten": 10, "eleven": 11, "twelve": 12, "thirteen": 13, "fourteen": 14,
        "fifteen": 15, "sixteen": 16, "seventeen": 17, "eighteen": 18, "nineteen": 19,
        "twenty": 20, "thirty": 30, "forty": 40, "fifty": 50,
        "sixty": 60, "seventy": 70, "eighty": 80, "ninety": 90,
    ]

    private static let nameParticles: Set<String> = [
        "da", "de", "di", "van", "von", "del", "la", "le", "bin", "al", "ibn", "dos", "das",
    ]

    private static let notNameWords: Set<String> = [
        "a", "an", "the", "of", "and", "or", "to", "in", "on", "for",
        "twinkle", "little", "star", "let", "it", "go", "over", "rainbow",
    ]

    static func match(_ guess: String, _ answer: String) -> Bool {
        let typed = normalize(guess)
        guard !typed.isEmpty else { return false }
        if typed == normalize(answer) { return true }
        guard looksLikePersonName(answer) else { return false }
        return nameParts(answer).contains(typed)
    }

    static func normalize(_ value: String) -> String {
        joined(words(of: value))
    }

    private static func words(of value: String) -> [String] {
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
    }

    private static func number(from words: [String]) -> String? {
        if words.count == 1, words[0].allSatisfy(\.isNumber), let value = Int(words[0]) {
            return String(value)
        }
        guard !words.isEmpty else { return nil }

        var total = 0
        var current = 0
        var sawNumber = false

        for word in words {
            if word == "and" { continue }
            if let value = smallNumbers[word] {
                current += value
                sawNumber = true
                continue
            }
            if word == "hundred" {
                current = (current == 0 ? 1 : current) * 100
                sawNumber = true
                continue
            }
            if word == "thousand" || word == "million" {
                let scale = word == "thousand" ? 1_000 : 1_000_000
                current = (current == 0 ? 1 : current) * scale
                total += current
                current = 0
                sawNumber = true
                continue
            }
            return nil
        }

        guard sawNumber else { return nil }
        return String(total + current)
    }

    private static func joined(_ words: [String]) -> String {
        number(from: words) ?? words.joined()
    }

    private static func looksLikePersonName(_ answer: String) -> Bool {
        let raw = answer.split(whereSeparator: \.isWhitespace).map(String.init)
        guard raw.count >= 3 else { return false }
        return raw.allSatisfy { word in
            let clean = String(word.filter(\.isLetter))
            guard !clean.isEmpty else { return false }
            let lower = clean.lowercased()
            if notNameWords.contains(lower) { return false }
            if nameParticles.contains(lower) { return true }
            guard let first = clean.first, first.isUppercase else { return false }
            return clean.dropFirst().allSatisfy(\.isLowercase)
        }
    }

    private static func nameParts(_ answer: String) -> Set<String> {
        let words = words(of: answer)
        guard words.count >= 3 else { return [] }
        var accepted: Set<String> = [words.joined()]
        accepted.insert(words[0] + words[words.count - 1])
        for start in 0..<words.count {
            for end in (start + 2)...words.count {
                accepted.insert(words[start..<end].joined())
            }
        }
        return accepted
    }
}
