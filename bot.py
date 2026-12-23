import yfinance as yf
import pandas as pd

def analisar_mercado(simbolo):
    dados = yf.Ticker(simbolo).history(period="1mo", interval="1d")

    if dados.empty:
        print("Não foi possível obter dados.")
        return

    fechos = dados["Close"].dropna()

    if len(fechos) < 7:
        print("Dados insuficientes.")
        return

    preco = float(fechos.iloc[-1])
    tendencia = float(fechos.tail(7).mean())

    print("Mercado:", simbolo)
    print("Preço atual:", preco)
    print("Média dos últimos 7 dias:", tendencia)

    if preco > tendencia:
        print("SINAL: POSSÍVEL COMPRA")
    elif preco < tendencia:
        print("SINAL: POSSÍVEL VENDA")
    else:
        print("SINAL: AGUARDAR")

analisar_mercado("BTC-USD")
