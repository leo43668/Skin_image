# backend/api/ai/__init__.py

"""
AI package initialization.

This package handles:
- Image analysis
- Text processing
- Audio analysis
- Multimodal integration
"""

from .image_processor import ImageProcessor
from .text_processor import TextProcessor
from .audio_processor import AudioProcessor
from .multimodal_processor import MultimodalDermatologyProcessor

__all__ = [
    "ImageProcessor",
    "TextProcessor",
    "AudioProcessor",
    "MultimodalDermatologyProcessor",
]
    