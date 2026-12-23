const DEMO_KEY = "gptTradeAIDemoV1";
const prices = { BTC: null, ETH: null };

function loadDemo() {
  try {
    const saved = JSON.parse(localStorage.getItem(DEMO_KEY));
    if (saved && saved.holdings) return saved;
  } catch (e) {}

  return {
    balance: 10000,
    holdings: { BTC: 0, ETH: 0 },
    history: []
  };
}

let demo = loadDemo();

function euro(n) {
  return Number(n).toLocaleString("pt-PT", {
    style: "currency",
    currency: "EUR"
  });
}

function saveDemo() {
  localStorage.setItem(DEMO_KEY, JSON.stringify(demo));
}

function render() {
  document.querySelector(".balance .amount").textContent =
    euro(demo.balance);

  document.getElementById("demo-holdings").textContent =
    "BTC: " + demo.holdings.BTC.toFixed(8) +
    " | ETH: " + demo.holdings.ETH.toFixed(8);

  document.getElementById("demo-history").innerHTML =
    demo.history.map(x => "<li>" + x + "</li>").join("");
}

async function atualizarPrecos() {
  try {
    const r = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=eur"
    );

    if (!r.ok) throw new Error();

    const d = await r.json();

    prices.BTC = Number(d.bitcoin.eur);
    prices.ETH = Number(d.ethereum.eur);

    document.getElementById("btc-price").textContent = euro(prices.BTC);
    document.getElementById("eth-price").textContent = euro(prices.ETH);

  } catch (e) {
    document.getElementById("demo-message").textContent =
      "Não foi possível atualizar os preços.";
  }
}

async function atualizarSinal() {
  const signal = document.getElementById("signal");
  const detail = document.getElementById("signal-detail");

  try {
    const r = await fetch(
      "https://raw.githubusercontent.com/claudio460/gpt-trade-ai/main/sinais.json?t=" + Date.now()
    );

    if (!r.ok) throw new Error();

    const d = await r.json();
    signal.textContent = d.sinal || "Sem sinal";

    detail.textContent = d.preco == null
      ? "Dados insuficientes para análise."
      : "Preço: $" + Number(d.preco).toLocaleString("en-US") +
        " | Média 7 dias: $" +
        Number(d.media_7_dias).toLocaleString("en-US") +
        ". Indicador simples, não é recomendação financeira.";

  } catch (e) {
    signal.textContent = "Sinal indisponível";
    detail.textContent = "Não foi possível carregar o sinal.";
  }
}

function operar(tipo) {
  const ativo = document.getElementById("demo-asset").value;
  const valor = Number(document.getElementById("demo-amount").value);
  const preco = prices[ativo];
  const msg = document.getElementById("demo-message");

  if (!preco || !Number.isFinite(valor) || valor <= 0) {
    msg.textContent = "Preço ou valor inválido.";
    return;
  }

  const quantidade = valor / preco;

  if (tipo === "buy") {
    if (valor > demo.balance) {
      msg.textContent = "Saldo virtual insuficiente.";
      return;
    }

    demo.balance -= valor;
    demo.holdings[ativo] += quantidade;
    demo.history.unshift("COMPRA DEMO " + ativo + " - " + euro(valor));

  } else {
    if (quantidade > demo.holdings[ativo]) {
      msg.textContent = "Quantidade insuficiente para vender.";
      return;
    }

    demo.balance += valor;
    demo.holdings[ativo] -= quantidade;
    demo.history.unshift("VENDA DEMO " + ativo + " - " + euro(valor));
  }

  demo.history = demo.history.slice(0, 20);
  saveDemo();
  render();

  msg.textContent = "Operação simulada concluída. Sem dinheiro real.";
}

document.getElementById("demo-buy").addEventListener("click", () => operar("buy"));
document.getElementById("demo-sell").addEventListener("click", () => operar("sell"));
document.getElementById("refresh").addEventListener("click", atualizarPrecos);
document.getElementById("analyze").addEventListener("click", atualizarSinal);

render();
atualizarPrecos();
atualizarSinal();
