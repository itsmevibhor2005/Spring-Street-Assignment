from fastapi import (
    APIRouter,
    Depends,
    HTTPException
)
import json

from sqlalchemy.orm import Session

from app.db.database import get_db

from app.db.models import (
    Product,
    Holding,
    PriceHistory,
    CountryExposure,
    SectorExposure,
)

from app.schema.product import (
    ProductResponse,
    HoldingResponse,
)

from app.services.yahoo_service import (
    fetch_stock_info,
    fetch_price_history,
)

router = APIRouter()

DEFAULT_SLUG = "global-growth-prisma"


@router.get("/")
def root():
    return {
        "message": "Spring Street backend running"
    }


@router.post("/seed")
def seed(
    db: Session = Depends(get_db)
):
    existing = db.query(Product).filter(
        Product.slug == DEFAULT_SLUG
    ).first()

    if existing:
        return {
            "message": "Already seeded"
        }

    product = Product(
        name="Global Growth Prisma",
        slug=DEFAULT_SLUG,
        description="Investment product demo"
    )

    db.add(product)
    db.commit()

    return {
        "message": "Seeded"
    }


@router.post("/seed-holdings")
def seed_holdings(
    db: Session = Depends(get_db)
):
    product = db.query(Product).filter(
        Product.slug == DEFAULT_SLUG
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    db.query(Holding).filter(
        Holding.product_id == product.id
    ).delete()

    with open(
        "portfolio.json",
        "r"
    ) as file:
        portfolio = json.load(file)

    for item in portfolio:
        ticker = item["ticker"]

        weight = item["weight"]

        data = fetch_stock_info(
            ticker
        )

        db.add(
            Holding(
                product_id=product.id,
                ticker=data["ticker"],
                company_name=data["company_name"],
                weight=weight,
                sector=data["sector"],
                country=data["country"],
            )
        )

    db.commit()

    return {
        "message": "Holdings seeded from portfolio.json"
    }

@router.post("/seed-price-history")
def seed_price_history(
    db: Session = Depends(get_db)
):
    product = db.query(Product).filter(
        Product.slug == DEFAULT_SLUG
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    # clear old rows
    db.query(PriceHistory).filter(
        PriceHistory.product_id == product.id
    ).delete()

    holdings = db.query(Holding).filter(
        Holding.product_id == product.id
    ).all()

    portfolio_by_date = {}

    for holding in holdings:
        history = fetch_price_history(
            holding.ticker
        )

        for row in history:
            date = row["date"]

            nav = row["nav"]

            weight = holding.weight

            if date not in portfolio_by_date:
                portfolio_by_date[date] = 0

            portfolio_by_date[date] += (
                nav * weight / 100
            )

    prev_nav = None

    for date in sorted(
        portfolio_by_date.keys()
    ):
        nav = portfolio_by_date[date]

        daily_return = None

        if prev_nav:
            daily_return = (
                (nav - prev_nav)
                / prev_nav
            ) * 100

        db.add(
            PriceHistory(
                product_id=product.id,
                date=date,
                nav=nav,
                daily_return=daily_return
            )
        )

        prev_nav = nav

    db.commit()

    return {
        "message":
        "Portfolio price history seeded"
    }
    

@router.post("/compute-exposure")
def compute_exposure(
    db: Session = Depends(get_db)
):
    product = db.query(Product).filter(
        Product.slug == DEFAULT_SLUG
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    holdings = db.query(Holding).filter(
        Holding.product_id == product.id
    ).all()

    country_map = {}
    sector_map = {}

    for h in holdings:
        country = h.country or "Unknown"
        sector = h.sector or "Unknown"

        country_map[country] = (
            country_map.get(country, 0)
            + h.weight
        )

        sector_map[sector] = (
            sector_map.get(sector, 0)
            + h.weight
        )

    for country, weight in country_map.items():
        db.add(
            CountryExposure(
                product_id=product.id,
                country=country,
                weight=weight
            )
        )

    for sector, weight in sector_map.items():
        db.add(
            SectorExposure(
                product_id=product.id,
                sector=sector,
                weight=weight
            )
        )

    db.commit()

    return {
        "message": "Exposure computed"
    }


@router.get(
    "/products",
    response_model=list[ProductResponse]
)
def products(
    db: Session = Depends(get_db)
):
    return db.query(Product).all()


@router.get(
    "/products/{slug}",
    response_model=ProductResponse
)
def product_detail(
    slug: str,
    db: Session = Depends(get_db)
):
    product = db.query(Product).filter(
        Product.slug == slug
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    return product


@router.get(
    "/products/{slug}/holdings",
    response_model=list[HoldingResponse]
)
def holdings(
    slug: str,
    db: Session = Depends(get_db)
):
    product = db.query(Product).filter(
        Product.slug == slug
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    return db.query(Holding).filter(
        Holding.product_id == product.id
    ).all()


@router.get(
    "/products/{slug}/price-history"
)
def price_history(
    slug: str,
    db: Session = Depends(get_db)
):
    product = db.query(Product).filter(
        Product.slug == slug
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    return db.query(
        PriceHistory
    ).filter(
        PriceHistory.product_id == product.id
    ).all()


@router.get(
    "/products/{slug}/country-exposure"
)
def country_exposure(
    slug: str,
    db: Session = Depends(get_db)
):
    product = db.query(Product).filter(
        Product.slug == slug
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    return db.query(
        CountryExposure
    ).filter(
        CountryExposure.product_id == product.id
    ).all()


@router.get(
    "/products/{slug}/sector-exposure"
)
def sector_exposure(
    slug: str,
    db: Session = Depends(get_db)
):
    product = db.query(Product).filter(
        Product.slug == slug
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    return db.query(
        SectorExposure
    ).filter(
        SectorExposure.product_id == product.id
    ).all()