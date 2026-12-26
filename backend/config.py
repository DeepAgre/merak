from pathlib import Path
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    database_url: str
    admin_api_key: str
    frontend_origin: str = "http://localhost:5173,http://127.0.0.1:5173"
    upload_dir: Path = Path(__file__).resolve().parent / "uploads"
    model_config = SettingsConfigDict(env_file=Path(__file__).resolve().parent / ".env", extra="ignore")


settings = Settings()
