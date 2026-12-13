// Permis chasse : l'application de révision, dans une vue web, entièrement hors ligne.
// Les pages sont dans le dossier www de l'appli et servies à l'adresse permis://localhost/,
// pour que la progression (localStorage) soit enregistrée sur l'iPhone comme sur un vrai site.

import SwiftUI
import UIKit
import WebKit

@main
struct PermisChasseApp: App {
    var body: some Scene {
        WindowGroup {
            // Clair ou sombre selon le réglage de l'iPhone : la page suit prefers-color-scheme.
            WebAppView()
                .ignoresSafeArea(edges: .bottom)
                .background(Color(uiColor: .appBackground))
        }
    }
}

extension UIColor {
    /// Fond de l'appli avant l'affichage de la page : blanc en mode clair, vert très sombre en mode sombre (comme la page).
    static let appBackground = UIColor { traits in
        traits.userInterfaceStyle == .dark
            ? UIColor(red: 12 / 255, green: 22 / 255, blue: 17 / 255, alpha: 1)
            : UIColor.white
    }
}

struct WebAppView: UIViewRepresentable {
    func makeCoordinator() -> Coordinator {
        Coordinator()
    }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.websiteDataStore = WKWebsiteDataStore.default()
        // Cris et chants : les sons se lancent dès qu’on touche ▶ (ou à l’affichage de la question).
        config.mediaTypesRequiringUserActionForPlayback = []
        config.allowsInlineMediaPlayback = true
        config.setURLSchemeHandler(context.coordinator.files, forURLScheme: LocalFiles.scheme)
        // Passerelles pour « Synchroniser » (copier, coller, partager le code de progression)
        // et pour les vibrations des réponses (« haptic »).
        for name in ["copy", "paste", "share", "haptic"] {
            config.userContentController.add(context.coordinator, name: name)
        }

        let webView = WKWebView(frame: .zero, configuration: config)
        context.coordinator.webView = webView
        webView.navigationDelegate = context.coordinator
        webView.uiDelegate = context.coordinator
        webView.isOpaque = false
        webView.backgroundColor = .appBackground
        webView.scrollView.backgroundColor = .appBackground
        webView.scrollView.contentInsetAdjustmentBehavior = .never
        webView.allowsBackForwardNavigationGestures = false
        if #available(iOS 16.4, *) {
            webView.isInspectable = true
        }
        if let url = URL(string: LocalFiles.scheme + "://localhost/index.html") {
            webView.load(URLRequest(url: url))
        }
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
        let files = LocalFiles()
        weak var webView: WKWebView?

        // Messages envoyés par la page (écran « Synchroniser »).
        func userContentController(_ userContentController: WKUserContentController,
                                   didReceive message: WKScriptMessage) {
            switch message.name {
            case "copy":
                if let text = message.body as? String {
                    UIPasteboard.general.string = text
                }
            case "paste":
                let text = UIPasteboard.general.string ?? ""
                if let data = try? JSONSerialization.data(withJSONObject: [text]),
                   let json = String(data: data, encoding: .utf8) {
                    webView?.evaluateJavaScript("window.__pasted && window.__pasted(\(json)[0])")
                }
            case "share":
                guard let text = message.body as? String, let webView = webView,
                      var top = webView.window?.rootViewController else { return }
                while let presented = top.presentedViewController { top = presented }
                let sheet = UIActivityViewController(activityItems: [text], applicationActivities: nil)
                sheet.popoverPresentationController?.sourceView = webView
                sheet.popoverPresentationController?.sourceRect = CGRect(x: webView.bounds.midX, y: webView.bounds.maxY - 80, width: 1, height: 1)
                top.present(sheet, animated: true)
            case "haptic":
                Haptics.play((message.body as? String) ?? "")
            default:
                break
            }
        }

        // Les pages de l'appli restent dans l'appli ; les liens externes (crédits photo) s'ouvrent dans Safari.
        func webView(_ webView: WKWebView,
                     decidePolicyFor navigationAction: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            guard let url = navigationAction.request.url, let scheme = url.scheme?.lowercased() else {
                decisionHandler(.cancel)
                return
            }
            if scheme == LocalFiles.scheme || scheme == "about" || scheme == "blob" || scheme == "data" {
                decisionHandler(.allow)
            } else {
                UIApplication.shared.open(url)
                decisionHandler(.cancel)
            }
        }

        // Liens qui demandent une nouvelle fenêtre : ouverts dans Safari.
        func webView(_ webView: WKWebView,
                     createWebViewWith configuration: WKWebViewConfiguration,
                     for navigationAction: WKNavigationAction,
                     windowFeatures: WKWindowFeatures) -> WKWebView? {
            if let url = navigationAction.request.url {
                UIApplication.shared.open(url)
            }
            return nil
        }

        // Si iOS arrête la page pour libérer de la mémoire, on la recharge (la progression est enregistrée).
        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
            webView.reload()
        }
    }
}

/// Sert les fichiers du dossier www intégré à l'appli.
final class LocalFiles: NSObject, WKURLSchemeHandler {
    static let scheme = "permis"

    private let root: URL = {
        let base = Bundle.main.resourceURL ?? Bundle.main.bundleURL
        return base.appendingPathComponent("www", isDirectory: true).standardizedFileURL
    }()

    func webView(_ webView: WKWebView, start urlSchemeTask: WKURLSchemeTask) {
        guard let url = urlSchemeTask.request.url else {
            urlSchemeTask.didFailWithError(URLError(.badURL))
            return
        }
        var path = url.path
        if path.isEmpty || path == "/" {
            path = "/index.html"
        }
        let file = root.appendingPathComponent(String(path.dropFirst())).standardizedFileURL
        let isInside = file.path.hasPrefix(root.path + "/")

        if isInside, let data = try? Data(contentsOf: file) {
            let headers = [
                "Content-Type": LocalFiles.mimeType(for: file.pathExtension),
                "Content-Length": String(data.count),
                "Cache-Control": "no-cache"
            ]
            if let response = HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: headers) {
                urlSchemeTask.didReceive(response)
            }
            urlSchemeTask.didReceive(data)
        } else {
            if let response = HTTPURLResponse(url: url, statusCode: 404, httpVersion: "HTTP/1.1", headerFields: ["Content-Type": "text/plain"]) {
                urlSchemeTask.didReceive(response)
            }
            urlSchemeTask.didReceive(Data())
        }
        urlSchemeTask.didFinish()
    }

    func webView(_ webView: WKWebView, stop urlSchemeTask: WKURLSchemeTask) {}

    static func mimeType(for ext: String) -> String {
        switch ext.lowercased() {
        case "html", "htm": return "text/html; charset=utf-8"
        case "js": return "text/javascript; charset=utf-8"
        case "css": return "text/css; charset=utf-8"
        case "json": return "application/json; charset=utf-8"
        case "svg": return "image/svg+xml"
        case "webp": return "image/webp"
        case "png": return "image/png"
        case "jpg", "jpeg": return "image/jpeg"
        case "woff2": return "font/woff2"
        case "mp3": return "audio/mpeg"
        case "txt": return "text/plain; charset=utf-8"
        default: return "application/octet-stream"
        }
    }
}

/// Retour haptique de l'appli : un vocabulaire court, envoyé par la page (sélection, action, bonne ou mauvaise réponse,
/// combo, gain, coffre, fin de série, passage de rang, alerte). Les motifs en plusieurs temps sont joués en séquence.
@MainActor
enum Haptics {
    private static let selection = UISelectionFeedbackGenerator()
    private static let notification = UINotificationFeedbackGenerator()
    private static func impact(_ style: UIImpactFeedbackGenerator.FeedbackStyle, _ intensity: CGFloat = 1) {
        let g = UIImpactFeedbackGenerator(style: style)
        g.impactOccurred(intensity: intensity)
    }
    private static func later(_ delay: Double, _ action: @escaping @MainActor () -> Void) {
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: UInt64(delay * 1_000_000_000))
            action()
        }
    }
    static func play(_ kind: String) {
        switch kind {
        case "sel": selection.selectionChanged()
        case "tap": impact(.light, 0.8)
        case "ok": notification.notificationOccurred(.success)
        case "ko": notification.notificationOccurred(.error)
        case "warn": notification.notificationOccurred(.warning)
        case "combo":
            impact(.rigid, 0.6); later(0.08) { Haptics.impact(.rigid, 0.8) }; later(0.16) { Haptics.impact(.rigid, 1) }
        case "gain":
            impact(.medium, 0.7); later(0.09) { Haptics.impact(.rigid, 1) }
        case "shake":
            for (i, t) in [0.0, 0.13, 0.26, 0.39, 0.52].enumerated() { later(t) { Haptics.impact(.light, 0.5 + 0.1 * CGFloat(i)) } }
        case "open":
            impact(.heavy, 1); later(0.12) { Haptics.notification.notificationOccurred(.success) }
        case "win":
            notification.notificationOccurred(.success); later(0.22) { Haptics.impact(.medium, 1) }
        case "level":
            impact(.heavy, 0.7); later(0.14) { Haptics.impact(.heavy, 0.85) }; later(0.28) { Haptics.impact(.heavy, 1) }
            later(0.5) { Haptics.notification.notificationOccurred(.success) }
        default: impact(.light, 0.6)
        }
    }
}
