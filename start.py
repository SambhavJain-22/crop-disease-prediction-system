"""
Single entry point - starts both FastAPI backend and React frontend.
Usage:  python start.py
"""

import subprocess
import sys
import time
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent


def main():
    procs = []

    try:
        # 1) FastAPI backend
        print("[*] Starting FastAPI backend on http://localhost:8000 ...")
        backend = subprocess.Popen(
            [sys.executable, "api/main.py"],
            cwd=str(BASE_DIR),
        )
        procs.append(backend)

        # Give the backend a moment to begin loading the model
        time.sleep(1)

        # 2) Vite React frontend
        print("[*] Starting React frontend on http://localhost:5173 ...")
        frontend = subprocess.Popen(
            ["npm", "run", "dev"],
            cwd=str(BASE_DIR / "frontend"),
            shell=True,
        )
        procs.append(frontend)

        print("")
        print("[OK] Both servers are starting!")
        print("     Backend  -> http://localhost:8000")
        print("     Frontend -> http://localhost:5173")
        print("")
        print("     Press Ctrl+C to stop both.")
        print("")

        # Wait for either process to exit
        while all(p.poll() is None for p in procs):
            time.sleep(1)

    except KeyboardInterrupt:
        print("\n[!] Shutting down...")

    finally:
        for p in procs:
            if p.poll() is None:
                p.terminate()
        for p in procs:
            p.wait()
        print("[OK] Both servers stopped.")


if __name__ == "__main__":
    main()
