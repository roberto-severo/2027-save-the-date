# 2027-save-the-date
Site Save the Date para o evento - Conferência anual 2027 (The Open Group Brazil Conference 2027).


## Novidade do protótipo 6
- Bloco de patrocínio: texto pede o material de benefícios e o botão abre um e-mail para contato@opengroup.com.br, já com assunto e texto.

## Do protótipo 5
- Aviso de brinde especial no bloco da pré-inscrição: quem fizer a pré-inscrição e depois se inscrever ganha um brinde do The Open Group. O texto fica em `js/evento.js` (brinde_titulo e brinde_texto).

## Do protótipo 4
- Logo do The Open Group no topo, sobre um selo branco. A imagem veio do site opengroup.org e é provisória: trocar pelo arquivo oficial em `img/` quando o Marketing enviar (e ajustar `logo` em `js/evento.js`).

## Do protótipo 3
- Cores do The Open Group (azul petróleo #00667F e verde-azulado #007C66), com o amarelo como toque quente do evento.
- Fonte Nunito, a mesma do site do The Open Group, guardada na pasta `fontes/` (não chama o Google a cada visita).


## O que veio do protótipo 2
- Calendário de novembro no topo, com os dias do evento circulados à mão (muda sozinho se a data mudar).
- Contagem regressiva com números que rolam.
- Ícones próprios: microfone (palestras), notebook (workshops), alfinete (local), agenda (botão).
- Próximas datas em linha do tempo.
- Pré-inscrição em forma de ingresso, com canhoto picotado.
- Rodapé com o contorno da Avenida Paulista e do MASP.
- Os blocos aparecem suavemente ao rolar a página (fica parado para quem desativa animações).
- O formulário está pronto para enviar ao Google Forms.

## O que tem nesta pasta
- `index.html` – a página.
- `privacidade.html` – política de privacidade (rascunho, precisa de revisão do Jurídico).
- `brazil-conference-2027.ics` – arquivo para salvar o evento na agenda.
- `css/estilo.css` – visual. As cores ficam no topo do arquivo.
- `img/` – logo (provisório).
- `fontes/` – fonte Nunito e a licença dela (livre para uso).
- `js/evento.js` – datas, e-mail, logo, Google Forms e todos os textos (português e inglês). É o único arquivo que você precisa editar.
- `js/pagina.js` – faz a página funcionar.

## Como ver no seu computador
Abra o `index.html` no navegador. O botão "EN" troca para inglês. O link com `?lang=en` no fim já abre em inglês.

## Como publicar na Hostinger
1. No hPanel, abra o Gerenciador de Arquivos.
2. Entre na pasta do seu domínio onde o site vai ficar.
3. Envie os arquivos deste repositório (menos o README.md), mantendo as pastas.
4. Confira se o `index.html` ficou direto dentro da pasta.

## Publicação
- Prévia em https://opengroup.com.br/std2027/ (publicada do main pela Hostinger; cada atualização no main vai para o ar).
- A página está escondida dos buscadores (`<meta name="robots" content="noindex, nofollow">` no `index.html` e no `privacidade.html`). Remover no lançamento.

## O que falta
- Link do Google Forms e os códigos dos campos (eu preencho em `js/evento.js`).
- Logo oficial do The Open Group em SVG, de preferência também na versão branca (pedir ao Marketing).
- Confirmar as datas (se mudar, editar `js/evento.js` e o `.ics`).
- Revisão da política de privacidade.
- Confirmar os workshops do 2º dia.
- Definir qual será o brinde e como conferir quem fez a pré-inscrição e depois se inscreveu (cruzar o e-mail do Google Forms com o do Sympla).
