import AVFoundation
import Foundation
import Speech

@MainActor
final class SpeechListener: ObservableObject {
    @Published var listening = false
    @Published var note = ""

    private let recognizer = SFSpeechRecognizer(locale: Locale(identifier: "en-US"))
    private let engine = AVAudioEngine()
    private var request: SFSpeechAudioBufferRecognitionRequest?
    private var task: SFSpeechRecognitionTask?
    private var tapInstalled = false
    private var heardFinal = false

    func toggle(onHeard: @escaping (String) -> Void) {
        if listening {
            stop()
            note = ""
            return
        }
        start(onHeard: onHeard)
    }

    func stop() {
        if engine.isRunning {
            engine.stop()
        }
        if tapInstalled {
            engine.inputNode.removeTap(onBus: 0)
            tapInstalled = false
        }
        request?.endAudio()
        task?.cancel()
        request = nil
        task = nil
        listening = false
    }

    private func start(onHeard: @escaping (String) -> Void) {
        note = "Listening… say the answer."
        SFSpeechRecognizer.requestAuthorization { [weak self] status in
            Task { @MainActor in
                guard let self else { return }
                guard status == .authorized else {
                    self.note = "Speech recognition permission is off. Type the answer instead."
                    return
                }
                let allowed = await AVAudioApplication.requestRecordPermission()
                guard allowed else {
                    self.note = "Microphone permission is off. Type the answer instead."
                    return
                }
                self.beginListening(onHeard: onHeard)
            }
        }
    }

    private func beginListening(onHeard: @escaping (String) -> Void) {
        guard let recognizer, recognizer.isAvailable else {
            note = "Speech is not available right now. Type the answer instead."
            return
        }

        stop()
        heardFinal = false
        let request = SFSpeechAudioBufferRecognitionRequest()
        request.shouldReportPartialResults = false
        self.request = request

        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.record, mode: .measurement, options: .duckOthers)
            try session.setActive(true, options: .notifyOthersOnDeactivation)

            let input = engine.inputNode
            let format = input.outputFormat(forBus: 0)
            input.installTap(onBus: 0, bufferSize: 1024, format: format) { buffer, _ in
                request.append(buffer)
            }
            tapInstalled = true
            engine.prepare()
            try engine.start()
        } catch {
            stop()
            note = "Could not start the microphone. Type the answer instead."
            return
        }

        listening = true
        note = "Listening… say the answer."
        task = recognizer.recognitionTask(with: request) { [weak self] result, error in
            Task { @MainActor in
                guard let self else { return }
                if let result, result.isFinal {
                    let spoken = result.bestTranscription.formattedString.trimmingCharacters(in: .whitespacesAndNewlines)
                    self.heardFinal = true
                    self.stop()
                    if spoken.isEmpty {
                        self.note = "I did not catch that. Try speaking again, or type the answer."
                    } else {
                        self.note = "Heard: \(spoken)"
                        onHeard(spoken)
                    }
                } else if error != nil, !self.heardFinal {
                    self.stop()
                    self.note = "Could not hear that. Try speaking again, or type the answer."
                }
            }
        }
    }
}
