"""Create and start a separate localhost PostgreSQL cluster for merak."""
import os
import secrets
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = Path(os.environ["LOCALAPPDATA"]) / "merak-postgres" / "data"
LOG = DATA.parent / "server.log"
ENV_FILE = ROOT / ".env"
BIN = Path(r"C:\Program Files\PostgreSQL\18\bin")
PORT = "5434"
FLAGS = subprocess.CREATE_NO_WINDOW if sys.platform == "win32" else 0


def run(*args, env=None):
    subprocess.run([str(args[0]), *map(str, args[1:])], check=True, env=env, creationflags=FLAGS)


def start():
    if not DATA.exists():
        raise SystemExit("Run: python -m backend.local_db init")
    result = subprocess.run([str(BIN / "pg_ctl.exe"), "status", "-D", str(DATA)], capture_output=True, creationflags=FLAGS)
    if result.returncode == 0:
        print("merak PostgreSQL is already running on localhost:5434")
        return
    run(BIN / "pg_ctl.exe", "start", "-D", DATA, "-l", LOG, "-o", f"-p {PORT} -h 127.0.0.1", "-w")
    print("merak PostgreSQL started on localhost:5434")


def init():
    if DATA.exists() or ENV_FILE.exists():
        raise SystemExit("Existing database or backend/.env found; refusing to replace it.")
    if not (BIN / "initdb.exe").exists():
        raise SystemExit("PostgreSQL 18 tools were not found. Install PostgreSQL or use another PostgreSQL server.")
    DATA.parent.mkdir(parents=True, exist_ok=True)
    password = secrets.token_hex(24)
    admin_key = secrets.token_hex(32)
    with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", delete=False, dir=DATA.parent) as temp:
        temp.write(password)
        password_file = Path(temp.name)
    try:
        run(BIN / "initdb.exe", "-D", DATA, "-U", "merak", "--auth-host=scram-sha-256", "--auth-local=trust", f"--pwfile={password_file}")
    finally:
        password_file.unlink(missing_ok=True)
    start()
    database_env = os.environ.copy()
    database_env["PGPASSWORD"] = password
    run(BIN / "createdb.exe", "-h", "127.0.0.1", "-p", PORT, "-U", "merak", "-E", "UTF8", "-T", "template0", "merak", env=database_env)
    ENV_FILE.write_text(f"DATABASE_URL=postgresql+psycopg://merak:{password}@127.0.0.1:{PORT}/merak\nADMIN_API_KEY={admin_key}\nFRONTEND_ORIGIN=http://localhost:5173,http://127.0.0.1:5173\n", encoding="utf-8")
    print("merak database created. Credentials are saved in backend/.env (ignored by Git).")


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] not in {"init", "start"}:
        raise SystemExit("Use: python -m backend.local_db init|start")
    {"init": init, "start": start}[sys.argv[1]]()
