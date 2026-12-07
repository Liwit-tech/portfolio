import Cocoa
import Vision

let arguments = CommandLine.arguments
let outputDirectory = arguments[1]
let files = (try? FileManager.default.contentsOfDirectory(atPath: arguments[2])) ?? []

try? FileManager.default.createDirectory(atPath: outputDirectory, withIntermediateDirectories: true)

for file in files.sorted().filter({ $0.hasSuffix(".png") }) {
    let inputPath = (arguments[2] as NSString).appendingPathComponent(file)
    guard let image = NSImage(contentsOfFile: inputPath),
          let cgImage = image.cgImage(forProposedRect: nil, context: nil, hints: nil) else { continue }

    let request = VNRecognizeTextRequest()
    request.recognitionLevel = .accurate
    request.usesLanguageCorrection = true

    let handler = VNImageRequestHandler(cgImage: cgImage, options: [:])
    try? handler.perform([request])

    let lines = (request.results as? [VNRecognizedTextObservation])?.compactMap {
        $0.topCandidates(1).first?.string
    } ?? []

    let outputName = (file as NSString).deletingPathExtension + ".txt"
    let outputPath = (outputDirectory as NSString).appendingPathComponent(outputName)
    try? lines.joined(separator: "\n").write(toFile: outputPath, atomically: true, encoding: .utf8)
}
