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
                HStack(spacing: 14) {
                    ForEach(Array(item.parts.prefix(bitsShown).enumerated()), id: \.offset) { index, part in
                        if index > 0 {
                            Text("+")
                                .font(.system(size: 36, weight: .black))
                        }
                        if let image = part.image {
                            Image("clue-\(image)")
                                .resizable()
                                .scaledToFit()
                                .frame(width: 128, height: 128)
                                .accessibilityHidden(true)
                        } else if let text = part.text {
                            Text(text)
                                .font(.system(size: 42, weight: .black))
                        }
                    }
                }
                .padding(20)
            }
        }
        .frame(maxWidth: .infinity, minHeight: 280)
        .overlay(RoundedRectangle(cornerRadius: 8).stroke(Color.black, lineWidth: 6))
        .foregroundStyle(Color.black)
    }
}
