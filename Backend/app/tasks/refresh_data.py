from sqlalchemy.orm import Session
from app.db.database import SessionLocal

from app.db.models import (
    Product,
    Holding,
    PriceHistory,
    CountryExposure,
    SectorExposure,
)

from app.services.yahoo_service import (
    fetch_stock_info,
    fetch_price_history,
)

from apscheduler.schedulers.background import (
    BackgroundScheduler
)

import json

DEFAULT_SLUG = "global-growth-prisma"


def refresh_all():
    print("Starting refresh...")

    db: Session = SessionLocal()

    try:
        product = db.query(Product).filter(
            Product.slug == DEFAULT_SLUG
        ).first()

        if not product:
            print("Product not found")
            return

        db.query(Holding).filter(
            Holding.product_id == product.id
        ).delete()

        db.query(PriceHistory).filter(
            PriceHistory.product_id == product.id
        ).delete()

        db.query(CountryExposure).filter(
            CountryExposure.product_id == product.id
        ).delete()

        db.query(SectorExposure).filter(
            SectorExposure.product_id == product.id
        ).delete()

        with open(
            "portfolio.json",
            "r"
        ) as file:
            portfolio = json.load(file)

        country_map = {}

        sector_map = {}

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

            country = data["country"] or "Unknown"

            country_map[country] = (
                country_map.get(country, 0)
                + weight
            )

            sector = data["sector"] or "Unknown"

            sector_map[sector] = (
                sector_map.get(sector, 0)
                + weight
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

        history = fetch_price_history(
            "AAPL"
        )

        for row in history:
            db.add(
                PriceHistory(
                    product_id=product.id,
                    date=row["date"],
                    nav=row["nav"],
                    daily_return=row["daily_return"],
                )
            )

        db.commit()

        print("Refresh completed")

    except Exception as e:
        print("Refresh failed:", e)

    finally:
        db.close()


def start_scheduler():
    scheduler = BackgroundScheduler()

    scheduler.add_job(
        refresh_all,
        "cron",
        hour=18,
        minute=0
    )

    scheduler.start()