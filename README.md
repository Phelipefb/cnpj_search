# Consulta de CNPJs com BrasilAPI

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![BrasilAPI](https://img.shields.io/badge/BrasilAPI-00A859?style=for-the-badge)](https://brasilapi.com.br/)
[![jsPDF](https://img.shields.io/badge/jsPDF-1B73E8?style=for-the-badge)](https://parall.ax/products/jspdf)
[![XLSX](https://img.shields.io/badge/XLSX-217346?style=for-the-badge&logo=microsoft-excel&logoColor=white)](https://sheetjs.com/)

Este projeto é uma aplicação web simples e prática para consultar informações cadastrais de empresas brasileiras a partir de CNPJs. A ideia principal é facilitar a busca em lote de dados públicos, permitindo que o usuário envie vários CNPJs de uma vez e visualize os resultados em uma tabela organizada.

## O que este projeto faz

A aplicação permite:

- inserir um ou vários CNPJs separados por vírgula ou quebra de linha;
- consultar automaticamente os dados via BrasilAPI;
- exibir informações como razão social, situação cadastral, endereço e município;
- acompanhar o progresso da consulta em tempo real;
- exportar os resultados para PDF ou Excel.

## Para que serve

Este projeto foi desenvolvido para ajudar profissionais, estudantes e pequenos times que precisam consultar informações de empresas de forma rápida e objetiva. Ele pode ser útil para:

- análise de cadastro de empresas;
- validação de dados cadastrais;
- organização de listas de CNPJs;
- geração de relatórios com facilidade.

## Como usar

1. Abra o arquivo index.html em um navegador.
2. Cole os CNPJs que deseja consultar no campo de texto.
3. Clique em "Consultar".
4. Aguarde o processamento e veja os resultados na tabela.
5. Se quiser, exporte os dados para PDF ou Excel.

> Observação: a aplicação aceita até 500 CNPJs por consulta.

## Tecnologias utilizadas

- HTML5 para estrutura da interface;
- CSS3 para estilização e responsividade;
- JavaScript para lógica da aplicação;
- BrasilAPI para consulta dos dados cadastrais;
- jsPDF para geração de arquivos em PDF;
- SheetJS (XLSX) para exportação em planilhas.

## Demonstração

<p align="center">
  <img src="assets/web-1.png" alt="Tela da aplicação de consulta de CNPJ" width="900" />
</p>

## Estrutura do projeto

```text
cnpj_search/
├── index.html
├── script.js
├── style.css
└── assets/
    └── web-1.png
```

## Considerações finais

Este projeto é um exemplo prático de como combinar tecnologias web simples para criar uma ferramenta útil e funcional.
