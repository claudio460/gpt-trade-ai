
import yfinance as yf
import pandas as pd

def analisar_mercado(simbolo):
    dados = yf.download(
        simbolo,
        period="1mo",
        interval="1d",
        progress=False
    )

    if dados.empty:
        print("Não foi possível obter dados.")
        return

    fecho = dados["Close"]

    # Garantir que temos uma única coluna de preços
    if isinstance(fecho, pd.DataFrame):
        fecho = fecho.iloc[:, 0]

    fecho = pd.to_numeric(fecho, errors="coerce").dropna()

    if len(fecho) < 7:
        print("Dados insuficientes para análise.")
        return

    media = fecho.rolling(window=7).mean()

    preco = float(fecho.iloc[-1])
    tendencia = float(media.iloc[-1])

    print("Mercado:", simbolo)
    print("Preço atual:", preco)
    print("Média dos últimos 7 dias:", tendencia)

    if preco > tendencia:
        print("SINAL: POSSÍVEL COMPRA")
    elif preco < tendencia:
        print("SINAL: POSSÍVEL VENDA")
    else:
        print("SINAL: NEUTRO")


analisar_mercado("BTC-USD")
