import SwiftUI

struct PictureBoard: View {
    let id: String
    let bitsShown: Int

    var body: some View {
        ZStack {
            RoundedRectangle(cornerRadius: 8)
                .fill(id == "justice" ? Color.black : Color(red: 0.96, green: 0.83, blue: 0.33))
            board
                .padding(20)
        }
        .frame(maxWidth: .infinity, minHeight: 280)
        .overlay(RoundedRectangle(cornerRadius: 8).stroke(Color.black, lineWidth: 6))
        .foregroundStyle(id == "justice" ? Color.white : Color.black)
    }

    @ViewBuilder
    private var board: some View {
        switch id {
        case "karaoke":
            HStack(spacing: 18) {
                if bitsShown >= 1 { Text("CARRY").font(word) }
                if bitsShown >= 2 { Text("O").font(.system(size: 84, weight: .black)).foregroundStyle(.orange) }
                if bitsShown >= 3 { Image(systemName: "key.fill").font(.system(size: 64)) }
            }
        case "justice":
            HStack(spacing: 10) {
                ForEach(Array("JUST"), id: \.self) { letter in
                    ZStack {
                        if bitsShown >= 1 {
                            RoundedRectangle(cornerRadius: 12).fill(Color(red: 0.78, green: 0.88, blue: 0.95))
                        }
                        if bitsShown >= 2 {
                            Text(String(letter)).font(.system(size: 32, weight: .black)).foregroundStyle(.black)
                        }
                    }
                    .frame(width: 72, height: 72)
                }
            }
        case "middle-school":
            VStack(spacing: 4) {
                if bitsShown >= 1 { Text("SCHOOL").font(word) }
                HStack {
                    if bitsShown >= 2 { Text("→").font(word).foregroundStyle(.red) }
                    if bitsShown >= 1 { Text("SCHOOL").font(word) }
                }
                if bitsShown >= 1 { Text("SCHOOL").font(word) }
            }
        case "sideburns":
            HStack {
                if bitsShown >= 1 { burnColumn }
                Spacer()
                if bitsShown >= 2 { burnColumn }
            }
            .frame(maxWidth: 420)
        case "blanket":
            HStack(alignment: .bottom, spacing: 16) {
                if bitsShown >= 1 { Rectangle().fill(Color.black).frame(width: 180, height: 8) }
                if bitsShown >= 2 { Text("ET").font(word) }
            }
        case "first-aid":
            VStack(spacing: 2) {
                Text(bitsShown >= 1 ? "aid" : " ").font(word).underline(bitsShown >= 2)
                Text(bitsShown >= 1 ? "aid" : " ").font(word)
                Text(bitsShown >= 1 ? "aid" : " ").font(word)
            }
        case "trail-mix":
            VStack(spacing: 2) {
                if bitsShown >= 1 { Text("RALIT").font(word); Text("ALITR").font(word) }
                if bitsShown >= 2 { Text("TRAIL").font(word); Text("ITLRA").font(word) }
            }
        case "blue-moon":
            if bitsShown >= 1 {
                HStack(spacing: 0) {
                    Text("M").font(word)
                    Text("OO").font(word).foregroundStyle(bitsShown >= 2 ? Color.blue : Color.black)
                    Text("NCE").font(word)
                    Text("O").font(word).foregroundStyle(bitsShown >= 2 ? Color.blue : Color.black)
                    Text("N").font(word)
                }
            }
        case "growing-old":
            ZStack {
                if bitsShown >= 1 { Text("D").font(.system(size: 84, weight: .black)).offset(x: 70, y: -70) }
                if bitsShown >= 2 { Text("L").font(.system(size: 52, weight: .black)) }
                if bitsShown >= 1 { Text("O").font(.system(size: 32, weight: .black)).offset(x: -70, y: 70) }
            }
            .frame(height: 220)
        case "shot-dark":
            Text(bitsShown >= 1 ? "SHOT" : " ")
                .font(.system(size: 64, weight: .black))
                .foregroundStyle(.white)
                .frame(maxWidth: 420, minHeight: 150)
                .background(bitsShown >= 2 ? Color.black : Color(white: 0.12))
        case "excuse-me":
            HStack(spacing: 18) {
                if bitsShown >= 1 { Text("X").font(word) }
                if bitsShown >= 2 { Text("QQ").font(word) }
                if bitsShown >= 3 { Text("ME").font(word) }
            }
        case "ready-to-go":
            HStack(spacing: 16) {
                if bitsShown >= 1 { Text("E").font(word).foregroundStyle(.red) }
                if bitsShown >= 2 { Text("GO GO").font(word) }
            }
        case "out-of-shape":
            VStack {
                if bitsShown >= 1 { Text("OUT").font(word); Text("OF").font(word) }
                if bitsShown >= 2 { Image(systemName: "pentagon").font(.system(size: 72)) }
            }
        case "batman":
            pair(bitsShown >= 1, bitsShown >= 2, left: { Image(systemName: "bird.fill").font(.system(size: 54)) }, right: "MAN")
        case "spiderman":
            pair(bitsShown >= 1, bitsShown >= 2, left: { Image(systemName: "ant.fill").font(.system(size: 54)) }, right: "MAN")
        case "cinderella":
            words(bitsShown, "CINDER", "ELLA")
        case "snow-white":
            pair(bitsShown >= 1, bitsShown >= 2, left: { Text("❄").font(.system(size: 64)) }, right: "WHITE")
        case "lion-king":
            pair(bitsShown >= 1, bitsShown >= 2, left: { Text("LION").font(word) }, rightView: { Image(systemName: "crown.fill").font(.system(size: 54)).foregroundStyle(.orange) })
        case "jaws":
            words(bitsShown, "JAW", "S")
        case "up-movie":
            VStack(spacing: 18) {
                if bitsShown >= 1 {
                    HStack(alignment: .bottom, spacing: 12) {
                        balloon(Color(red: 0.91, green: 0.36, blue: 0.30), height: 52)
                        balloon(Color(red: 0.94, green: 0.71, blue: 0.16), height: 58)
                        balloon(Color(red: 0.36, green: 0.55, blue: 0.94), height: 52)
                        balloon(Color(red: 0.25, green: 0.62, blue: 0.42), height: 48)
                    }
                }
                if bitsShown >= 2 {
                    Image(systemName: "house.fill")
                        .font(.system(size: 54))
                        .padding(.top, 18)
                }
            }
        case "home-alone":
            pair(bitsShown >= 1, bitsShown >= 2, left: { Image(systemName: "house.fill").font(.system(size: 54)) }, right: "ALONE")
        case "let-it-go":
            VStack { if bitsShown >= 1 { Text("LET IT").font(word) }; if bitsShown >= 2 { Text("GO").font(word).offset(y: 8) } }
        case "yellow-sub":
            VStack { if bitsShown >= 1 { Text("YELLOW").font(word) }; if bitsShown >= 2 { Image(systemName: "ferry.fill").font(.system(size: 54)) } }
        case "twinkle":
            HStack { if bitsShown >= 1 { Text("★").font(.system(size: 54)) }; if bitsShown >= 2 { Text("★ little star").font(word) } }
        case "paris":
            words(bitsShown, "PAIR", "IS")
        case "iceland":
            words(bitsShown, "ICE", "LAND")
        case "hollywood":
            VStack { if bitsShown >= 1 { Text("HOLLY").font(word) }; if bitsShown >= 2 { Text("WOOD").font(word) } }
        case "egypt":
            pair(bitsShown >= 1, bitsShown >= 2, left: { Image(systemName: "oval.fill").font(.system(size: 48)) }, right: "YPT")
        case "hot-dog":
            pair(bitsShown >= 1, bitsShown >= 2, left: { Text("HOT").font(word).foregroundStyle(.red) }, rightView: { Image(systemName: "dog.fill").font(.system(size: 54)) })
        case "pancake":
            words(bitsShown, "PAN", "CAKE")
        case "pineapple":
            words(bitsShown, "PINE", "APPLE")
        case "ice-cream":
            words(bitsShown, "ICE", "CREAM")
        case "sunglasses":
            pair(bitsShown >= 1, bitsShown >= 2, left: { Text("SUN").font(word).foregroundStyle(.red) }, rightView: { Image(systemName: "eyeglasses").font(.system(size: 48)) })
        case "football":
            pair(bitsShown >= 1, bitsShown >= 2, left: { Text("FOOT").font(word) }, rightView: { Image(systemName: "soccerball").font(.system(size: 54)) })
        case "rainbow":
            VStack { if bitsShown >= 1 { Text("RAIN").font(word) }; if bitsShown >= 2 { Image(systemName: "rainbow").font(.system(size: 64)) } }
        case "piece-cake":
            pair(bitsShown >= 1, bitsShown >= 2, left: { Text("PIECE").font(word) }, rightView: { Image(systemName: "triangle.fill").font(.system(size: 48)) })
        default:
            pair(bitsShown >= 1, bitsShown >= 2, left: { Image(systemName: "clock.fill").font(.system(size: 54)) }, right: "FLIES")
        }
    }

    private var word: Font { .system(size: 42, weight: .black) }

    private func balloon(_ color: Color, height: CGFloat) -> some View {
        VStack(spacing: 0) {
            Ellipse()
                .fill(color)
                .frame(width: 42, height: height)
            Rectangle()
                .fill(Color.black)
                .frame(width: 2, height: 28)
        }
    }

    private var burnColumn: some View {
        VStack(spacing: 0) {
            ForEach(Array("BURN"), id: \.self) { letter in
                Text(String(letter)).font(word)
            }
        }
    }

    private func words(_ bits: Int, _ first: String, _ second: String) -> some View {
        HStack(spacing: 16) {
            if bits >= 1 { Text(first).font(word) }
            if bits >= 2 { Text(second).font(word) }
        }
    }

    private func pair<Left: View>(_ showLeft: Bool, _ showRight: Bool, left: () -> Left, right: String) -> some View {
        HStack(spacing: 16) {
            if showLeft { left() }
            if showRight { Text(right).font(word) }
        }
    }

    private func pair<Left: View, Right: View>(_ showLeft: Bool, _ showRight: Bool, left: () -> Left, rightView: () -> Right) -> some View {
        HStack(spacing: 16) {
            if showLeft { left() }
            if showRight { rightView() }
        }
    }
}
