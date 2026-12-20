import SwiftUI

struct PictureBoard: View {
    let id: String
    let bitsShown: Int

    private var item: PictureItem? {
        PackLoader.pictures.first { $0.id == id }
    }

    var body: some View {
        ZStack {
            RoundedRectangle(cornerRadius: 8)
                .fill(Color(red: 0.96, green: 0.83, blue: 0.33))
            if let item {
                board(for: item)
                    .padding(20)
            }
        }
        .frame(maxWidth: .infinity, minHeight: 280)
        .overlay(RoundedRectangle(cornerRadius: 8).stroke(Color.black, lineWidth: 6))
        .foregroundStyle(Color.black)
    }

    @ViewBuilder
    private func board(for item: PictureItem) -> some View {
        let parts = Array(item.parts.prefix(bitsShown))
        let layout = item.layout ?? "join"
        if layout == "inside", parts.count >= 2 {
            if let outer = parts[0].text, let inner = parts[1].text, outer != inner {
                let mid = outer.index(outer.startIndex, offsetBy: (outer.count + 1) / 2)
                Text(String(outer[..<mid]) + inner + String(outer[mid...]))
                    .font(.system(size: 42, weight: .black))
                    .minimumScaleFactor(0.4)
                    .lineLimit(1)
            } else {
                ZStack {
                    partView(parts[0], size: 168, wordSize: 42)
                    partView(parts[1], size: 72, wordSize: 28)
                        .padding(.horizontal, 8)
                        .padding(.vertical, 4)
                        .background(Color(red: 0.96, green: 0.83, blue: 0.33))
                        .clipShape(RoundedRectangle(cornerRadius: 8))
                }
                .frame(width: 200, height: 200)
            }
        } else if layout == "stack" || layout == "over" {
            VStack(spacing: 8) {
                ForEach(Array(parts.enumerated()), id: \.offset) { _, part in
                    partView(part, size: 128, wordSize: 42)
                }
                Text(layout == "stack" ? "Read the bottom line first." : "Read the top line first.")
                    .font(.system(size: 16, weight: .bold))
            }
        } else {
            HStack(spacing: 14) {
                ForEach(Array(parts.enumerated()), id: \.offset) { index, part in
                    if index > 0 {
                        Text("+")
                            .font(.system(size: 36, weight: .black))
                    }
                    partView(part, size: 128, wordSize: (part.text?.count ?? 0) > 8 ? 22 : 42)
                }
            }
        }
    }

    @ViewBuilder
    private func partView(_ part: PicturePart, size: CGFloat, wordSize: CGFloat) -> some View {
        if let image = part.image {
            Image("clue-\(image)")
                .resizable()
                .scaledToFit()
                .frame(width: size, height: size)
                .accessibilityHidden(true)
        } else if let text = part.text {
            Text(text)
                .font(.system(size: wordSize, weight: .black))
                .minimumScaleFactor(0.4)
                .lineLimit(1)
        }
    }
}
