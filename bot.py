import yfinance as yf
import pandas as pd

def analisar_mercado(simbolo):
    dados = yf.download(simbolo, period="1mo", interval="1d")

    if dados.empty:
        print("Não foi possível obter dados.")
        return

    media = dados["Close"].rolling(window=7).mean()
    preco = dados["Close"].iloc[-1]
    tendencia = media.iloc[-1]

    print("Mercado:", simbolo)
    print("Preço atual:", preco)

    if preco > tendencia:
        print("SINAL: POSSÍVEL COMPRA")
    else:
        print("SINAL: POSSÍVEL VENDA")

analisar_mercado("BTC-USD")
