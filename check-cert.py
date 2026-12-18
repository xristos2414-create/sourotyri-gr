#!/usr/bin/env python3
"""Exit 0 if https://www.sourotyri.gr serves a cert valid for the hostname, else 1."""
import socket, ssl, os, base64, sys
from urllib.parse import urlparse
host = 'www.sourotyri.gr'
proxy = urlparse(os.environ['https_proxy'])
s = socket.create_connection((proxy.hostname, proxy.port), timeout=30)
auth = base64.b64encode(f"{proxy.username}:{proxy.password}".encode()).decode()
s.sendall((f"CONNECT {host}:443 HTTP/1.1\r\nHost: {host}:443\r\nProxy-Authorization: Basic {auth}\r\n\r\n").encode())
resp = b''
while b'\r\n\r\n' not in resp:
    chunk = s.recv(4096)
    if not chunk: sys.exit(1)
    resp += chunk
ctx = ssl.create_default_context()
try:
    ss = ctx.wrap_socket(s, server_hostname=host)
    print('CERT OK', ss.getpeercert().get('subjectAltName'))
    sys.exit(0)
except Exception as e:
    print('CERT NOT READY:', e)
    sys.exit(1)
