async function atualizarPrecos() {
  const btc = document.getElementById("btc-price");
  const eth = document.getElementById("eth-price");

  try {
    const resposta = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true"
    );

    if (!resposta.ok) throw new Error("Erro");

    const dados = await resposta.json();

    btc.textContent = "$" + dados.bitcoin.usd.toLocaleString("en-US");
    eth.textContent = "$" + dados.ethereum.usd.toLocaleString("en-US");

    document.getElementById("btc-change").textContent =
      dados.bitcoin.usd_24h_change.toFixed(2) + "% nas últimas 24h";

    document.getElementById("eth-change").textContent =
      dados.ethereum.usd_24h_change.toFixed(2) + "% nas últimas 24h";
  } catch {
    btc.textContent = "Indisponível";
    eth.textContent = "Indisponível";
  }
}

async function atualizarSinal() {
  const signal = document.getElementById("signal");
  const detail = document.getElementById("signal-detail");

  signal.textContent = "A carregar análise...";
  detail.textContent = "A consultar o robô Python.";

  try {
    const resposta = await fetch(
      "https://raw.githubusercontent.com/claudio460/gpt-trade-ai/main/sinais.json?t=" + Date.now()
    );

    if (!resposta.ok) throw new Error("Erro");

    const dados = await resposta.json();

    signal.textContent = dados.sinal || "Sem sinal";

    if (dados.preco == null) {
      detail.textContent = "Dados insuficientes para análise.";
      return;
    }

    const data = dados.data
      ? new Date(dados.data).toLocaleString("pt-PT")
      : "Indisponível";

    detail.textContent =
      "Preço: $" + Number(dados.preco).toLocaleString("en-US") +
      " | Média 7 dias: $" + Number(dados.media_7_dias).toLocaleString("en-US") +
      " | Atualizado: " + data +
      ". Indicador simples, não é recomendação financeira.";

  } catch {
    signal.textContent = "Sinal indisponível";
    detail.textContent = "Não foi possível carregar o sinal. Tenta novamente.";
  }
}

document.getElementById("refresh").addEventListener("click", atualizarPrecos);
document.getElementById("analyze").addEventListener("click", atualizarSinal);

atualizarPrecos();
atualizarSinal();
