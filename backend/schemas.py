from pydantic import BaseModel, Field


class ProductInput(BaseModel):
    slug: str = Field(pattern=r"^[a-z0-9]+(?:-[a-z0-9]+)*$", max_length=120)
    name: str = Field(min_length=1, max_length=160)
    category: str = Field(min_length=1, max_length=100)
    price: int = Field(gt=0)
    image: str = Field(min_length=1)
    note: str = Field(min_length=1, max_length=240)
    description: str = Field(min_length=1)
    tag: str = Field(default="", max_length=80)
    allergens: str = Field(min_length=1, max_length=240)
    sizes: list[str] = Field(min_length=1)
    featured: bool = False
    published: bool = True
    sort_order: int = 100


class OfferInput(BaseModel):
    text: str = Field(min_length=1, max_length=240)
    action: str = Field(min_length=1, max_length=120)
    published: bool = True
    sort_order: int = 100


class ReviewInput(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    text: str = Field(min_length=1)
    published: bool = True
    sort_order: int = 100


class FaqInput(BaseModel):
    question: str = Field(min_length=1, max_length=240)
    answer: str = Field(min_length=1)
    published: bool = True
    sort_order: int = 100
