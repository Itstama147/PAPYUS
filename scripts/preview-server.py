"""Server statis preview dengan Cache-Control: no-store — hindari gambar basi saat iterasi.

Direktori disetel via `directory=` (path), bukan chdir, supaya tetap jalan
meski `next build` menghapus & membuat ulang folder out/.
"""
import http.server
import socketserver
import functools

OUT_DIR = "/home/user/papyus-web/out"

class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, max-age=0")
        self.send_header("Pragma", "no-cache")
        super().end_headers()

    def log_message(self, fmt, *args):
        pass  # senyapkan log agar ringkas

socketserver.TCPServer.allow_reuse_address = True
handler = functools.partial(NoCacheHandler, directory=OUT_DIR)
with socketserver.TCPServer(("0.0.0.0", 8000), handler) as httpd:
    httpd.serve_forever()
