import http.server
import socketserver
import socket
import sys
import os

PORT_START = 8000
MAX_PORT_ATTEMPTS = 100

def get_open_port(start_port):
    port = start_port
    while port < start_port + MAX_PORT_ATTEMPTS:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(('localhost', port))
                return port
            except socket.error:
                port += 1
    raise IOError("Could not find an open port")

# Change directory to the script's directory so it serves its files
script_dir = os.path.dirname(os.path.realpath(__file__))
os.chdir(script_dir)

try:
    port = get_open_port(PORT_START)
    Handler = http.server.SimpleHTTPRequestHandler
    # Allow port reuse
    socketserver.TCPServer.allow_reuse_address = True
    
    with socketserver.TCPServer(('0.0.0.0', port), Handler) as httpd:
        print(f"DEPLOYMENT_SUCCESS: Server started at http://localhost:{port}")
        print(f"Serving dashboard files from: {script_dir}")
        sys.stdout.flush()
        httpd.serve_forever()
except Exception as e:
    print(f"Error starting server: {e}", file=sys.stderr)
    sys.exit(1)
