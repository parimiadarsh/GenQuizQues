import SwiftUI

struct CharadeStill: View {
    let scene: String
    let stage: Int

    var body: some View {
        ZStack {
            RoundedRectangle(cornerRadius: 18).fill(sky)
            still
        }
        .frame(height: 280)
        .clipShape(RoundedRectangle(cornerRadius: 18))
    }

    private var sky: Color {
        switch scene {
        case "stars": return Color(red: 0.11, green: 0.16, blue: 0.29)
        case "submarine", "clownfish": return Color(red: 0.12, green: 0.44, blue: 0.55)
        case "shark", "ship", "up", "oz": return Color(red: 0.56, green: 0.78, blue: 0.88)
        default: return Color(red: 0.95, green: 0.82, blue: 0.62)
        }
    }

    @ViewBuilder
    private var still: some View {
        switch scene {
        case "birthday":
            VStack {
                if stage >= 3 { HStack { candle; candle; candle } }
                RoundedRectangle(cornerRadius: 8).fill(Color.white).frame(width: 160, height: stage >= 2 ? 80 : 36)
            }
        case "stars":
            HStack(spacing: 24) {
                Image(systemName: "star.fill").foregroundStyle(.yellow).font(.system(size: stage >= 2 ? 42 : 28))
                if stage >= 2 { Image(systemName: "star.fill").foregroundStyle(.white).font(.system(size: 54)) }
                if stage >= 3 { Image(systemName: "moon.fill").foregroundStyle(.yellow).font(.system(size: 36)) }
            }
        case "bells":
            VStack {
                Image(systemName: "bell.fill").font(.system(size: stage >= 2 ? 84 : 48)).foregroundStyle(.yellow)
                if stage >= 3 { Capsule().fill(Color.white).frame(width: 220, height: 10) }
            }
        case "snowqueen", "frozen":
            VStack {
                Image(systemName: "triangle.fill").font(.system(size: stage >= 2 ? 90 : 54)).foregroundStyle(.white)
                if stage >= 3 { Image(systemName: "snowflake").font(.system(size: 36)).foregroundStyle(.white) }
            }
        case "submarine":
            Capsule().fill(Color.yellow).frame(width: stage >= 2 ? 220 : 140, height: 54)
                .overlay(alignment: .top) { if stage >= 2 { Rectangle().fill(Color.yellow).frame(width: 18, height: 24).offset(y: -18) } }
        case "rainbow":
            VStack {
                Image(systemName: "rainbow").font(.system(size: stage >= 2 ? 90 : 54))
                if stage >= 3 { HStack { Capsule().fill(Color.white).frame(width: 50, height: 22); Capsule().fill(Color.white).frame(width: 50, height: 22) } }
            }
        case "yesterday":
            VStack {
                RoundedRectangle(cornerRadius: 8).fill(Color.white).frame(width: 120, height: 140)
                    .overlay { if stage >= 3 { Text("31").font(.largeTitle.bold()).foregroundStyle(.black) } }
                if stage >= 2 { Rectangle().fill(Color.red).frame(width: 120, height: 18).offset(y: -148) }
            }
        case "hello":
            RoundedRectangle(cornerRadius: 16).fill(Color.black).frame(width: stage >= 2 ? 80 : 70, height: stage >= 2 ? 140 : 110)
                .overlay { if stage >= 3 { Image(systemName: "phone.waves.left.and.right").foregroundStyle(.white) } }
        case "shark":
            VStack {
                Spacer()
                Image(systemName: "triangle.fill").rotationEffect(.degrees(stage >= 2 ? 90 : 0)).font(.system(size: stage >= 2 ? 70 : 36)).foregroundStyle(.gray)
                Rectangle().fill(Color(red: 0.94, green: 0.84, blue: 0.64)).frame(height: 70)
            }
        case "ship":
            VStack {
                Spacer()
                Image(systemName: "sailboat.fill").font(.system(size: stage >= 2 ? 80 : 48)).foregroundStyle(.white)
                if stage >= 3 { Image(systemName: "mountain.2.fill").foregroundStyle(.white) }
                Rectangle().fill(Color.blue).frame(height: 50)
            }
        case "lion":
            VStack {
                Circle().fill(Color.orange).frame(width: stage >= 2 ? 110 : 64, height: stage >= 2 ? 110 : 64)
                    .overlay { if stage >= 3 { Image(systemName: "face.smiling") } }
                if stage >= 2 { Capsule().fill(Color.brown).frame(width: 160, height: 28) }
            }
        case "toys":
            HStack {
                RoundedRectangle(cornerRadius: 10).fill(Color.blue).frame(width: 70, height: stage >= 2 ? 80 : 50)
                if stage >= 2 { Circle().fill(Color.yellow).frame(width: 70, height: 70) }
            }
        case "cars":
            VStack {
                Spacer()
                RoundedRectangle(cornerRadius: 16).fill(Color.red).frame(width: stage >= 2 ? 200 : 120, height: 54)
                    .overlay { if stage >= 3 { HStack { Circle().fill(Color.white).frame(width: 14); Circle().fill(Color.white).frame(width: 14) } } }
                Rectangle().fill(Color.gray).frame(height: 40)
            }
        case "alone":
            VStack {
                if stage >= 2 { Image(systemName: "house.fill").font(.system(size: 90)).foregroundStyle(.brown) }
                else { Rectangle().fill(Color(red: 0.96, green: 0.89, blue: 0.77)).frame(width: 140, height: 90) }
                if stage >= 3 { Image(systemName: "person.fill").font(.title) }
            }
        case "up":
            VStack {
                HStack {
                    Circle().fill(Color.red).frame(width: 28)
                    if stage >= 2 { Circle().fill(Color.yellow).frame(width: 28); Circle().fill(Color.blue).frame(width: 28) }
                }
                if stage >= 3 { Image(systemName: "house.fill").font(.system(size: 64)).foregroundStyle(.brown) }
            }
        case "clownfish":
            Capsule().fill(Color.orange).frame(width: stage >= 2 ? 160 : 80, height: 54)
                .overlay { if stage >= 3 { HStack { Rectangle().fill(Color.white).frame(width: 10); Rectangle().fill(Color.white).frame(width: 10) } } }
        case "wizard":
            VStack {
                HStack {
                    Circle().stroke(Color.black, lineWidth: 4).frame(width: 36)
                    Circle().stroke(Color.black, lineWidth: 4).frame(width: 36)
                }
                if stage >= 2 { Circle().fill(Color(red: 0.95, green: 0.82, blue: 0.72)).frame(width: 80) }
                if stage >= 3 { Image(systemName: "bolt.fill").foregroundStyle(.yellow) }
            }
        case "oz":
            VStack {
                Spacer()
                if stage >= 3 { HStack { Image(systemName: "person.fill"); Image(systemName: "dog.fill") } }
                Rectangle().fill(Color.yellow).frame(height: stage >= 2 ? 70 : 40)
            }
        default:
            VStack {
                Capsule().fill(Color.green).frame(width: stage >= 2 ? 180 : 90, height: 28)
                if stage >= 3 { Image(systemName: "lizard.fill").font(.system(size: 48)).foregroundStyle(.green) }
            }
        }
    }

    private var candle: some View {
        VStack(spacing: 0) {
            Circle().fill(Color.red).frame(width: 8, height: 8)
            Rectangle().fill(Color.yellow).frame(width: 6, height: 28)
        }
    }
}
