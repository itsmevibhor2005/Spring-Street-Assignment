import yfinance as yf
from datetime import date


def fetch_stock_info(ticker: str):
    stock = yf.Ticker(ticker)

    info = stock.info

    return {
        "ticker": ticker,
        "company_name": info.get("longName"),
        "sector": info.get("sector"),
        "country": info.get("country"),
    }


def fetch_price_history(ticker: str):
    stock = yf.Ticker(ticker)

    history = stock.history(period="1mo")

    rows = []

    prev_close = None

    for idx, row in history.iterrows():
        close = float(row["Close"])

        daily_return = None

        if prev_close:
            daily_return = (
                (close - prev_close)
                / prev_close
            ) * 100

        rows.append(
            {
                "date": idx.date(),
                "nav": close,
                "daily_return": daily_return,
            }
        )

        prev_close = close

    return rows