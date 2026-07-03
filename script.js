let lancamentos = [];

// 🧮 CALCULO GÁS
function calcular() {
    let valorTotal = parseFloat(document.getElementById("valorTotal").value);
    let tabela = parseFloat(document.getElementById("tabela").value);

    if (!valorTotal || valorTotal <= 0) {
        alert("Digite um valor válido!");
        return;
    }

    let quantidadeGas = Math.round(valorTotal / tabela);
    let valorTabela = quantidadeGas * tabela;
    let diferenca = valorTotal - valorTabela;

    document.getElementById("resultado").innerHTML = `
        <p><strong>${quantidadeGas} gás</strong></p>
        <p>Valor tabela: R$ ${valorTabela.toFixed(2)}</p>
        <p>Diferença: R$ ${diferenca.toFixed(2)}</p>
    `;
}

// 📏 RAMPA
function calcularRampa() {
    let tipo = document.getElementById("tipoBotijao").value;
    let altura = parseInt(document.getElementById("altura").value);
    let comprimento = parseInt(document.getElementById("comprimento").value);

    if (!altura || !comprimento) {
        alert("Preencha os campos!");
        return;
    }

    let base = tipo === "P13" ? 4 : 1;
    let total = base * altura * comprimento;

    document.getElementById("resultadoRampa").innerHTML = `
        <p><strong>${base} x ${altura} x ${comprimento}</strong></p>
        <p><strong>Total:</strong> ${total}</p>
    `;
}

// ➕ ADICIONAR LANÇAMENTO
function adicionar() {
    let tipo = document.getElementById("tipoLancamento").value;
    let estado = document.getElementById("estado").value;
    let qtd = parseInt(document.getElementById("quantidade").value);

    if (!qtd || qtd <= 0) {
        alert("Digite quantidade válida!");
        return;
    }

    lancamentos.push({ tipo, estado, qtd });

    document.getElementById("quantidade").value = "";

    render();
}

// 📋 TABELA
function render() {
    let tbody = document.getElementById("tabelaLancamentos");
    tbody.innerHTML = "";

    lancamentos.forEach((l, i) => {
        tbody.innerHTML += `
            <tr>
                <td>${l.tipo}</td>
                <td>${l.estado}</td>
                <td>${l.qtd}</td>
                <td>
                    <button onclick="editar(${i})">✏️</button>
                    <button onclick="excluir(${i})">🗑️</button>
                </td>
            </tr>
        `;
    });
}

// ✏️ EDITAR
function editar(i) {
    let item = lancamentos[i];

    document.getElementById("tipoLancamento").value = item.tipo;
    document.getElementById("estado").value = item.estado;
    document.getElementById("quantidade").value = item.qtd;

    lancamentos.splice(i, 1);
    render();
}

// 🗑️ EXCLUIR
function excluir(i) {
    lancamentos.splice(i, 1);
    render();
}

// 📦 FECHAMENTO
function fechar() {
    let cheio = 0;
    let vazio = 0;

    lancamentos.forEach(l => {
        if (l.estado === "cheio") cheio += l.qtd;
        if (l.estado === "vazio") vazio += l.qtd;
    });

    document.getElementById("resultadoFechamento").innerHTML = `
        <p><strong>Cheios:</strong> ${cheio}</p>
        <p><strong>Vazios:</strong> ${vazio}</p>
        <p><strong>Total:</strong> ${cheio + vazio}</p>
    `;
}