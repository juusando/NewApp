import UIKit
import WebKit
import Capacitor

/// Custom bridge view controller that disables text selection and native text interaction
/// at the WebView level (CSS injection + disabling link/text affordances).
class AppViewController: CAPBridgeViewController {

    override func capacitorDidLoad() {
        super.capacitorDidLoad()
        injectNoTextSelectionScript()
        disableTextEditingAffordances()
    }

    /// Injects a user script at document start to enforce no text selection / no callout
    /// (reinforces index.css so it applies before any content and at native WebView level).
    private func injectNoTextSelectionScript() {
        let css = """
        (function() {
            var style = document.createElement('style');
            style.textContent = 'html, body, * { -webkit-user-select: none !important; user-select: none !important; -webkit-touch-callout: none !important; }';
            if (document.documentElement) {
                document.documentElement.appendChild(style);
            } else {
                document.addEventListener('DOMContentLoaded', function() { document.documentElement.appendChild(style); });
            }
        })();
        """
        let script = WKUserScript(
            source: css,
            injectionTime: .atDocumentStart,
            forMainFrameOnly: true
        )
        webView?.configuration.userContentController.addUserScript(script)
    }

    /// Disables WebView-level text editing affordances (link preview, native text UI).
    private func disableTextEditingAffordances() {
        guard let webView = webView else { return }
        webView.allowsLinkPreview = false
        // Disable native text interaction (selection, magnifier, callout) on the WebView.
        // WKWebView does not expose UITextInteraction directly; the injected CSS + allowsLinkPreview
        // achieve the intended behavior. On iOS 15+, the injected script prevents the text interaction UI.
        if #available(iOS 16.4, *) {
            webView.isInspectable = false
        }
    }
}
