#!/usr/bin/env python3
import socket, sys, os, base64, select
from urllib.parse import urlparse
proxy = urlparse(os.environ['https_proxy'])
host, port = sys.argv[1], int(sys.argv[2])
s = socket.create_connection((proxy.hostname, proxy.port), timeout=30)
auth = base64.b64encode(f"{proxy.username}:{proxy.password}".encode()).decode()
s.sendall((f"CONNECT {host}:{port} HTTP/1.1\r\nHost: {host}:{port}\r\n"
           f"Proxy-Authorization: Basic {auth}\r\n\r\n").encode())
resp = b''
while b'\r\n\r\n' not in resp:
    chunk = s.recv(4096)
    if not chunk: sys.exit(1)
    resp += chunk
if b' 200 ' not in resp.split(b'\r\n')[0]:
    sys.stderr.write(resp.decode(errors='replace')); sys.exit(1)
while True:
    r,_,_ = select.select([s, 0], [], [], 120)
    if not r: break
    for f in r:
        data = os.read(0, 65536) if f == 0 else s.recv(65536)
        if not data: sys.exit(0)
        if f == 0: s.sendall(data)
        else: os.write(1, data)
