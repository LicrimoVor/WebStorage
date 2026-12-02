import pytest
from app.modules.auth.appearance import Appearance
from pydantic import ValidationError


def test_existing_appearance_uses_default_typography():
    settings = Appearance.model_validate({"light": None, "dark": None})
    assert settings.font_size == 13
    assert settings.font_weight == 400


def test_typography_round_trip():
    settings = Appearance(font_size=18, font_weight=600)
    assert Appearance.model_validate(settings.model_dump()) == settings


@pytest.mark.parametrize("value", [12, 21, 14.5, "18", True])
def test_font_size_is_validated(value):
    with pytest.raises(ValidationError):
        Appearance.model_validate({"font_size": value})


@pytest.mark.parametrize("value", [100, 450, 800, "bold"])
def test_font_weight_is_validated(value):
    with pytest.raises(ValidationError):
        Appearance.model_validate({"font_weight": value})
