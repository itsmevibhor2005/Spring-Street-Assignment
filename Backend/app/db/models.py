from sqlalchemy import (
    Column,
    Integer,
    String,
    Float,
    Date,
    ForeignKey,
)

from sqlalchemy.orm import relationship

from .database import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String, nullable=False)

    slug = Column(String, unique=True, nullable=False)

    description = Column(String)

    holdings = relationship(
        "Holding",
        back_populates="product",
        cascade="all, delete-orphan"
    )

    price_history = relationship(
        "PriceHistory",
        cascade="all, delete-orphan"
    )

    country_exposures = relationship(
        "CountryExposure",
        cascade="all, delete-orphan"
    )

    sector_exposures = relationship(
        "SectorExposure",
        cascade="all, delete-orphan"
    )


class Holding(Base):
    __tablename__ = "holdings"

    id = Column(Integer, primary_key=True)

    product_id = Column(
        Integer,
        ForeignKey("products.id")
    )

    ticker = Column(String)

    company_name = Column(String)

    weight = Column(Float)

    sector = Column(String)

    country = Column(String)

    product = relationship(
        "Product",
        back_populates="holdings"
    )


class PriceHistory(Base):
    __tablename__ = "price_history"

    id = Column(Integer, primary_key=True)

    product_id = Column(
        Integer,
        ForeignKey("products.id")
    )

    date = Column(Date)

    nav = Column(Float)

    daily_return = Column(Float)

    product = relationship("Product")


class CountryExposure(Base):
    __tablename__ = "country_exposure"

    id = Column(Integer, primary_key=True)

    product_id = Column(
        Integer,
        ForeignKey("products.id")
    )

    country = Column(String)

    weight = Column(Float)

    product = relationship("Product")


class SectorExposure(Base):
    __tablename__ = "sector_exposure"

    id = Column(Integer, primary_key=True)

    product_id = Column(
        Integer,
        ForeignKey("products.id")
    )

    sector = Column(String)

    weight = Column(Float)

    product = relationship("Product")