const fs = require('fs');

async function build() {
  try {
    const response = await fetch('https://liturgia.up.railway.app/');
    if (!response.ok) throw new Error(`Erro na API: ${response.statusText}`);
    
    const data = await response.json();

    const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Liturgia Diária Católica - Carregamento rápido">
    <title>Liturgia Diária - ${data.data}</title>
    <style>
        :root {
            color-scheme: light dark;
        }
        body {
            font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
            line-height: 1.6;
            max-width: 800px;
            margin: 0 auto;
            padding: 1rem;
            background-color: #fcfcfc;
            color: #111;
        }
        @media (prefers-color-scheme: dark) {
            body { background-color: #121212; color: #eee; }
        }
        header {
            text-align: center;
            border-bottom: 2px solid #ccc;
            padding-bottom: 1rem;
            margin-bottom: 2rem;
        }
        h1, h2, h3 { color: #b71c1c; }
        @media (prefers-color-scheme: dark) { h1, h2, h3 { color: #ff5252; } }
        .leitura {
            margin-bottom: 2.5rem;
        }
        .referencia {
            font-weight: bold;
            font-style: italic;
            margin-bottom: 0.5rem;
        }
    </style>
</head>
<body>
    <header>
        <h1>Liturgia Diária</h1>
        <p><strong>Data:</strong> ${data.data}</p>
        <p><strong>Liturgia:</strong> ${data.liturgia}</p>
        <p><strong>Cor:</strong> ${data.cor}</p>
    </header>

    <main>
        ${(data.primeiraLeitura && data.primeiraLeitura.referencia) ? `
        <article class="leitura">
            <h2>Primeira Leitura</h2>
            <p class="referencia">${data.primeiraLeitura.referencia}</p>
            <p>${data.primeiraLeitura.texto}</p>
        </article>` : ''}

        ${(data.salmo && data.salmo.referencia) ? `
        <article class="leitura">
            <h2>Salmo</h2>
            <p class="referencia">${data.salmo.referencia}</p>
            <p>${data.salmo.texto}</p>
        </article>` : ''}

        ${(data.segundaLeitura && data.segundaLeitura.referencia) ? `
        <article class="leitura">
            <h2>Segunda Leitura</h2>
            <p class="referencia">${data.segundaLeitura.referencia}</p>
            <p>${data.segundaLeitura.texto}</p>
        </article>` : ''}

        ${(data.evangelho && data.evangelho.referencia) ? `
        <article class="leitura">
            <h2>Evangelho</h2>
            <p class="referencia">${data.evangelho.referencia}</p>
            <p>${data.evangelho.texto}</p>
        </article>` : ''}
    </main>
</body>
</html>`;

    // Salva o arquivo HTML gerado
    fs.writeFileSync('index.html', html);
    console.log('Arquivo index.html gerado com sucesso!');

  } catch (error) {
    console.error('Falha ao gerar o site da liturgia:', error);
    process.exit(1);
  }
}

build();