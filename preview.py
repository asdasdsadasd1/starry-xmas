"""Keep the original browser origin so the editor can find local drafts."""
from http.client import HTTPConnection, HTTPException
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
from pathlib import Path
import socket
import sys
import webbrowser

ROOT = Path(__file__).resolve().parent
HOST = "0.0.0.0"  # 监听所有网卡，同一 WiFi 下的手机也能打开
PORT = 12251
ADDRESS = (HOST, PORT)
LOOPBACK = ("127.0.0.1", PORT)
URL = f"http://127.0.0.1:{PORT}/"


def lan_address():
    """本机在局域网里的 IP，取不到时返回 None。"""
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        sock.connect(("8.8.8.8", 80))
        return sock.getsockname()[0]
    except OSError:
        return None
    finally:
        sock.close()


class PreviewServer(ThreadingHTTPServer):
    allow_reuse_address = False


def serving_this_editor():
    conn = HTTPConnection(*LOOPBACK, timeout=2)
    try:
        conn.request("GET", "/")
        response = conn.getresponse()
        index = (ROOT / "index.html").read_bytes()
        return response.status == 200 and response.read(len(index) + 1) == index
    except (OSError, HTTPException):
        return False
    finally:
        conn.close()


def main():
    handler = partial(SimpleHTTPRequestHandler, directory=str(ROOT))
    try:
        server = PreviewServer(ADDRESS, handler)
    except OSError:
        if not serving_this_editor():
            sys.exit("无法启动本地预览。也可以双击同目录的 index.html 打开独立工作台。")
        server = None

    print("圣诞树工作台", URL, flush=True)
    lan = lan_address()
    if lan:
        print(f"同一 WiFi 下的手机可以打开 http://{lan}:{PORT}/", flush=True)
        print("手机上能看树，但摄像头手势用不了——浏览器只在 https 或本机授权摄像头。", flush=True)
        print("要在手机上用手势，请部署到公网 https，见 README「部署到 GitHub Pages」。", flush=True)
    if "--no-browser" not in sys.argv:
        webbrowser.open(URL)
    if server:
        print("使用时请保留此窗口，可以最小化。关闭窗口即可停止预览。")
        with server:
            try:
                server.serve_forever()
            except KeyboardInterrupt:
                pass


if __name__ == "__main__":
    main()
