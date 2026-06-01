from pydantic import BaseModel


class ProductResponse(BaseModel):
    id: int
    name: str
    slug: str
    description: str | None = None

    class Config:
        from_attributes = True


class HoldingResponse(BaseModel):
    ticker: str
    company_name: str | None = None
    weight: float | None = None
    sector: str | None = None
    country: str | None = None

    class Config:
        from_attributes = True