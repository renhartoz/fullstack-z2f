import sys
import os
server_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "../server"))
if server_dir not in sys.path: sys.path.append(server_dir)
from server.main import app
