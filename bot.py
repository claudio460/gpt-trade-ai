import yfinance as yf
import json
from datetime import datetime, timezone

def analisar_mercado(simbolo):
    dados = yf.Ticker(simbolo).history(period="1mo", interval="1d")

    if dados.empty or len(dados) < 7:
        return {
            "ativo": simbolo,
            "sinal": "SEM DADOS",
            "preco": None
        }

    fechos = dados["Close"].dropna()
    preco = float(fechos.iloc[-1])
    media = float(fechos.tail(7).mean())

    if preco > media:
        sinal = "POSSÍVEL COMPRA"
    elif preco < media:
        sinal = "POSSÍVEL VENDA"
    else:
        sinal = "AGUARDAR"

    return {
        "ativo": simbolo,
        "preco": round(preco, 2),
        "media_7_dias": round(media, 2),
        "sinal": sinal,
        "data": datetime.now(timezone.utc).isoformat()
    }

resultado = analisar_mercado("BTC-USD")

with open("sinais.json", "w", encoding="utf-8") as ficheiro:
    json.dump(resultado, ficheiro, indent=4, ensure_ascii=False)

print(resultado)
