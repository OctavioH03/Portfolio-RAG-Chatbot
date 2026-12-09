from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent

class SystemPrompt:
    def __init__(self):
        path = Path(f"{BASE_DIR}/system_prompt.txt")
        self.prompt = path.read_text(encoding="utf-8")
    def __str__(self) -> str:
        return f"{self.prompt}"

class RefusalPrompt:
    def __init__(self):
        path = Path(f"{BASE_DIR}/refusal_prompt.txt")
        self.prompt = path.read_text(encoding="utf-8")
    def __str__(self) -> str:
        return f"{self.prompt}"

class RewritePrompt:
    def __init__(self):
        path = Path(f"{BASE_DIR}/rewrite_prompt.txt")
        self.prompt = path.read_text(encoding="utf-8")

    def __str__(self):
        return f"{self.prompt}"