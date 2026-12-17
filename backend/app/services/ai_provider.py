from abc import ABC, abstractmethod
from typing import Any, Dict, List, Optional
import httpx

from app.core.config import get_settings
from app.services.evaluator import evaluate_speaking_or_text


class AIProvider(ABC):
    """Server-side provider interface for communication & interview evaluation."""

    provider_name: str = "base"

    @abstractmethod
    def evaluate_response(
        self,
        text: str,
        context_prompt: str,
        duration_sec: int = 0,
        target_duration_sec: int = 60,
        pause_count: Optional[int] = None,
        has_audio: bool = False,
        expected_keywords: Optional[List[str]] = None,
        framework_mode: bool = False,
    ) -> Dict[str, Any]:
        raise NotImplementedError


class RuleBasedAIProvider(AIProvider):
    """Deterministic linguistic evaluator requiring zero external API keys."""

    provider_name = "rule_based"

    def evaluate_response(
        self,
        text: str,
        context_prompt: str,
        duration_sec: int = 0,
        target_duration_sec: int = 60,
        pause_count: Optional[int] = None,
        has_audio: bool = False,
        expected_keywords: Optional[List[str]] = None,
        framework_mode: bool = False,
    ) -> Dict[str, Any]:
        return evaluate_speaking_or_text(
            text=text,
            duration_sec=duration_sec,
            target_duration_sec=target_duration_sec,
            pause_count=pause_count,
            has_audio=has_audio,
            expected_keywords=expected_keywords,
            framework_mode=framework_mode,
        )


class OpenAICompatibleProvider(AIProvider):
    """Optional OpenAI integration (server-side API key only, falls back cleanly)."""

    provider_name = "openai"

    def __init__(self, api_key: str, model: str):
        self.api_key = api_key
        self.model = model
        self.fallback = RuleBasedAIProvider()

    def evaluate_response(
        self,
        text: str,
        context_prompt: str,
        duration_sec: int = 0,
        target_duration_sec: int = 60,
        pause_count: Optional[int] = None,
        has_audio: bool = False,
        expected_keywords: Optional[List[str]] = None,
        framework_mode: bool = False,
    ) -> Dict[str, Any]:
        base_result = self.fallback.evaluate_response(
            text=text,
            context_prompt=context_prompt,
            duration_sec=duration_sec,
            target_duration_sec=target_duration_sec,
            pause_count=pause_count,
            has_audio=has_audio,
            expected_keywords=expected_keywords,
            framework_mode=framework_mode,
        )
        if not self.api_key or not text.strip():
            return base_result
        try:
            resp = httpx.post(
                "https://api.openai.com/v1/chat/completions",
                headers={"Authorization": f"Bearer {self.api_key}"},
                json={
                    "model": self.model,
                    "messages": [
                        {
                            "role": "system",
                            "content": (
                                "You are an English communication coach for Tamil-speaking walk-in job candidates. "
                                "Give 2 concise improvement tips and a natural, non-robotic rewrite in plain text."
                            ),
                        },
                        {
                            "role": "user",
                            "content": f"Prompt: {context_prompt}\nLearner response: {text}",
                        },
                    ],
                    "temperature": 0.3,
                    "max_tokens": 250,
                },
                timeout=12.0,
            )
            if resp.status_code == 200:
                ai_text = resp.json()["choices"][0]["message"]["content"].strip()
                base_result["evaluation_source"] = "ai_llm"
                base_result["ai_coaching_note"] = ai_text
                base_result["evaluation_note"] = "Combined rule-based metrics with server-side OpenAI coaching."
        except Exception:
            pass
        return base_result


def get_ai_provider() -> AIProvider:
    settings = get_settings()
    if settings.AI_PROVIDER.lower() == "openai" and settings.OPENAI_API_KEY:
        return OpenAICompatibleProvider(settings.OPENAI_API_KEY, settings.OPENAI_MODEL)
    return RuleBasedAIProvider()
