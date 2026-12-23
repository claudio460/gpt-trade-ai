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

document.getElementById("refresh").addEventListener("click", atualizarPrecos);

document.getElementById("analyze").addEventListener("click", function () {
  document.getElementById("signal").textContent = "Modo demonstração";
  document.getElementById("signal-detail").textContent =
    "Análise de demonstração. Não é uma recomendação de compra ou venda.";
});

atualizarPrecos();
