async function consultarCNPJs() {
  const input = document.getElementById("cnpjInput").value;
  const cnpjs = input
    .split(/[\n,]+/)
    .map((c) => c.replace(/\D/g, ""))
    .filter((c) => c.length === 14)
    .slice(0, 500);

  const total = cnpjs.length;
  let concluídos = 0;

  const tbody = document.querySelector("#tabelaResultados tbody");
  tbody.innerHTML = "";

  const progressoLabel = document.getElementById("progressoLabel");
  const barraInterna = document.getElementById("barraInterna");

  progressoLabel.textContent = `Progresso: 0 / ${total}`;
  barraInterna.style.width = "0%";

  const consultas = cnpjs.map((cnpj, index) =>
    fetch(`https://brasilapi.com.br/api/cnpj/v1/${cnpj}`)
      .then((res) => {
        if (!res.ok) throw new Error("CNPJ não encontrado");
        return res.json();
      })
      .then((data) => {
        adicionarLinha(
          index + 1,
          cnpj,
          data.razao_social,
          data.descricao_situacao_cadastral,
          data.logradouro,
          data.numero,
          data.complemento,
          data.bairro,
          data.municipio,
          data.uf,
          data.cep
        );
      })
      .catch((error) => {
        adicionarLinha(
          index + 1,
          cnpj,
          `Erro: ${error.message}`,
          "",
          "",
          "",
          "",
          "",
          "",
          "",
          ""
        );
      })
      .finally(() => {
        concluídos++;
        progressoLabel.textContent = `Progresso: ${concluídos} / ${total}`;
        barraInterna.style.width = `${(concluídos / total) * 100}%`;
      })
  );

  await Promise.allSettled(consultas);
}

function adicionarLinha(
  index,
  cnpj,
  nome,
  status,
  logradouro,
  numero,
  complemento,
  bairro,
  municipio,
  uf,
  cep
) {
  const tbody = document.querySelector("#tabelaResultados tbody");
  const row = document.createElement("tr");

  const celulas = [
    index,
    formatarCNPJ(cnpj),
    nome || "—",
    status || "—",
    logradouro || "—",
    numero || "—",
    complemento || "—",
    bairro || "—",
    municipio || "—",
    uf || "—",
    cep || "—",
  ];

  celulas.forEach((valor) => {
    const td = document.createElement("td");
    td.textContent = valor;
    row.appendChild(td);
  });

  tbody.appendChild(row);
}

function formatarCNPJ(cnpj) {
  cnpj = cnpj.replace(/\D/g, "");
  return cnpj.replace(
    /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
    "$1.$2.$3/$4-$5"
  );
}

function exportarParaPDF() {
  const tabela = document.getElementById("tabelaResultados");
  if (!tabela) {
    alert("Tabela não encontrada!");
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.text("Relatório de Consulta de CNPJs", 14, 10);
  doc.text(`Gerado em: ${new Date().toLocaleString()}`, 14, 16);

  const headers = [];
  const body = [];

  const ths = tabela.querySelectorAll("thead th");
  ths.forEach((th) => headers.push(th.innerText));

  const rows = tabela.querySelectorAll("tbody tr");
  rows.forEach((tr) => {
    const rowData = [];
    tr.querySelectorAll("td").forEach((td, index) => {
      let texto = td.innerText;
      if (index === 1) {
        texto = formatarCNPJ(texto);
      }
      rowData.push(texto);
    });
    body.push(rowData);
  });

  doc.autoTable({
    head: [headers],
    body: body,
    startY: 20,
    styles: { fontSize: 9 },
    headStyles: { fillColor: [22, 160, 133] },
    theme: "grid",
    margin: { top: 20 },
  });

  doc.save("consulta_cnpjs.pdf");
}

function exportarParaExcel() {
  const tabela = document.getElementById("tabelaResultados");
  if (!tabela) {
    alert("Tabela não encontrada!");
    return;
  }

  const wb = XLSX.utils.book_new();
  const ws_data = [];

  const headers = Array.from(tabela.querySelectorAll("thead th")).map(
    (th) => th.innerText
  );
  ws_data.push(headers);

  const rows = tabela.querySelectorAll("tbody tr");
  rows.forEach((tr) => {
    const rowData = [];
    tr.querySelectorAll("td").forEach((td, index) => {
      let texto = td.innerText;
      if (index === 1) {
        texto = formatarCNPJ(texto);
      }
      rowData.push(texto);
    });
    ws_data.push(rowData);
  });

  const ws = XLSX.utils.aoa_to_sheet(ws_data);

  ws["!cols"] = [
    { wch: 5 }, // #
    { wch: 20 }, // CNPJ
    { wch: 30 }, // Empresa
    { wch: 15 }, // Status
    { wch: 30 }, // Logradouro
    { wch: 10 }, // Número
    { wch: 20 }, // Complemento
    { wch: 20 }, // Bairro
    { wch: 20 }, // Município
    { wch: 10 }, // UF
    { wch: 15 }, // CEP
  ];

  XLSX.utils.book_append_sheet(wb, ws, "Consulta CNPJs");
  XLSX.writeFile(wb, "consulta_cnpjs.xlsx");
}

// Ativa cópia ao clicar em qualquer célula da tabela
document
  .getElementById("tabelaResultados")
  .addEventListener("click", function (e) {
    const alvo = e.target;
    if (alvo.tagName === "TD") {
      const texto = alvo.textContent.trim();
      if (texto !== "") {
        navigator.clipboard
          .writeText(texto)
          .then(() => {
            alvo.style.backgroundColor = "#c8e6c9"; // feedback visual
            setTimeout(() => {
              alvo.style.backgroundColor = ""; // remove após 500ms
            }, 500);
          })
          .catch((err) => {
            console.error("Erro ao copiar:", err);
          });
      }
    }
  });

// Cópia com tooltip ao clicar em células da tabela
document
  .getElementById("tabelaResultados")
  .addEventListener("click", function (e) {
    const alvo = e.target;
    if (alvo.tagName === "TD") {
      const texto = alvo.textContent.trim();
      if (texto !== "") {
        navigator.clipboard
          .writeText(texto)
          .then(() => {
            mostrarTooltip(e.pageX, e.pageY);
            alvo.style.backgroundColor = "#c8e6c9";
            setTimeout(() => {
              alvo.style.backgroundColor = "";
            }, 500);
          })
          .catch((err) => {
            console.error("Erro ao copiar:", err);
          });
      }
    }
  });

function mostrarTooltip(x, y) {
  const tooltip = document.getElementById("tooltip");
  tooltip.style.left = `${x + 10}px`;
  tooltip.style.top = `${y - 30}px`;
  tooltip.style.opacity = 1;

  setTimeout(() => {
    tooltip.style.opacity = 0;
  }, 1000);
}
