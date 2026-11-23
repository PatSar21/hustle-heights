// Puts a store caption above a simulator screenshot, in the game's pixel style.
// usage: swift frame.swift <font.ttf> <in.png> <out.png> "LINE 1|LINE 2|..." [shot width share] [font px]
// Defaults fit the iPhone set (0.833, 64 px); the iPad set uses 0.80 and 80 px.
// Output has the same size as the input (1320 x 2868 for the 6.9" set).
import Foundation
import CoreGraphics
import CoreText
import ImageIO
import UniformTypeIdentifiers

let a = CommandLine.arguments
let fontURL = URL(fileURLWithPath: a[1]), inURL = URL(fileURLWithPath: a[2]), outURL = URL(fileURLWithPath: a[3])
let lines = a[4].split(separator: "|").map(String.init)
let share = a.count > 5 ? CGFloat(Double(a[5])!) : 1100.0 / 1320.0
let fpx = a.count > 6 ? CGFloat(Double(a[6])!) : 64

func rgb(_ hex: UInt32, _ alpha: CGFloat = 1) -> CGColor {
    CGColor(red: CGFloat(hex >> 16 & 255) / 255, green: CGFloat(hex >> 8 & 255) / 255, blue: CGFloat(hex & 255) / 255, alpha: alpha)
}

guard let src = CGImageSourceCreateWithURL(inURL as CFURL, nil), let shot = CGImageSourceCreateImageAtIndex(src, 0, nil) else { fatalError("cannot read \(inURL.path)") }
let W = shot.width, H = shot.height
let cs = CGColorSpace(name: CGColorSpace.sRGB)!
let ctx = CGContext(data: nil, width: W, height: H, bitsPerComponent: 8, bytesPerRow: 0, space: cs, bitmapInfo: CGImageAlphaInfo.noneSkipLast.rawValue)! // no alpha: App Store Connect rejects screenshots with transparency
let w = CGFloat(W), h = CGFloat(H)

// background: dusk purple at the top fading into the game's near-black
let grad = CGGradient(colorsSpace: cs, colors: [rgb(0x2a1d3d), rgb(0x0b0a12)] as CFArray, locations: [0, 1])!
ctx.drawLinearGradient(grad, start: CGPoint(x: 0, y: h), end: CGPoint(x: 0, y: h - 1100), options: [.drawsAfterEndLocation])

// screenshot, scaled down, with a pixel border and a hard black shadow (like the game's UI boxes)
let sw: CGFloat = (w * share).rounded(), sh = (sw * h / w).rounded()
let sx = ((w - sw) / 2).rounded(), bottom: CGFloat = 56
let rect = CGRect(x: sx, y: bottom, width: sw, height: sh)
let radius: CGFloat = 72, border: CGFloat = 10
let outer = rect.insetBy(dx: -border, dy: -border)
ctx.setFillColor(rgb(0x000000))
ctx.addPath(CGPath(roundedRect: outer.offsetBy(dx: 18, dy: -18), cornerWidth: radius + border, cornerHeight: radius + border, transform: nil)); ctx.fillPath()
ctx.setFillColor(rgb(0x3a3047))
ctx.addPath(CGPath(roundedRect: outer, cornerWidth: radius + border, cornerHeight: radius + border, transform: nil)); ctx.fillPath()
ctx.saveGState()
ctx.addPath(CGPath(roundedRect: rect, cornerWidth: radius, cornerHeight: radius, transform: nil)); ctx.clip()
ctx.interpolationQuality = .high
ctx.draw(shot, in: rect)
ctx.restoreGState()

// caption, centred in the space above the screenshot
var err: Unmanaged<CFError>?
CTFontManagerRegisterFontsForURL(fontURL as CFURL, .process, &err)
let font = CTFontCreateWithName("PressStart2P-Regular" as CFString, fpx, nil)
let lineH: CGFloat = (fpx * 1.625).rounded(), shadow: CGFloat = (fpx / 8).rounded()
let areaTop = h, areaBottom = outer.maxY + 10
let blockH = lineH * CGFloat(lines.count - 1) + fpx
let firstBase = (areaTop + areaBottom) / 2 + blockH / 2 - fpx
ctx.setShouldAntialias(false) // pixel font: keep the edges hard
for (i, line) in lines.enumerated() {
    let color = i == 0 ? rgb(0xffb43a) : rgb(0xf2e9d8)
    for (dx, dy, c) in [(shadow, -shadow, rgb(0x000000)), (0, 0, color)] {
        let attr = NSAttributedString(string: line, attributes: [kCTFontAttributeName as NSAttributedString.Key: font, kCTForegroundColorAttributeName as NSAttributedString.Key: c])
        let ct = CTLineCreateWithAttributedString(attr)
        let lw = CTLineGetTypographicBounds(ct, nil, nil, nil)
        ctx.textPosition = CGPoint(x: ((w - CGFloat(lw)) / 2).rounded() + dx, y: firstBase - lineH * CGFloat(i) + dy)
        CTLineDraw(ct, ctx)
    }
}

let img = ctx.makeImage()!
let dest = CGImageDestinationCreateWithURL(outURL as CFURL, UTType.png.identifier as CFString, 1, nil)!
CGImageDestinationAddImage(dest, img, nil)
guard CGImageDestinationFinalize(dest) else { fatalError("cannot write \(outURL.path)") }
print("wrote \(outURL.lastPathComponent) \(W)x\(H)")
