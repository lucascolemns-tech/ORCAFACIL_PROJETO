# OrçaFácil

[🇧🇷 Português](README.md) · [🇺🇸 English](README.en.md)

> Crie, apresente e acompanhe orçamentos profissionais no navegador, sem depender de planilhas.

## Demonstração

[**Abrir o OrçaFácil**](https://lucascolemns-tech.github.io/ORCAFACIL_PROJETO/)

O aplicativo funciona em computadores e celulares. Use o exemplo preenchido para conhecer o fluxo sem começar com uma página vazia.

## O que o projeto faz

O OrçaFácil ajuda prestadores de serviço a montar uma proposta clara para cada cliente. Você informa o serviço, adiciona materiais ou etapas com quantidade e preço, define a validade e acompanha o status do orçamento.

A prévia é atualizada enquanto o formulário é preenchido. Depois, você pode salvar o orçamento neste navegador, imprimir ou salvar como PDF, e preparar uma mensagem para revisar e enviar pelo WhatsApp.

## Como usar

1. Abra a demonstração e escolha **Ver exemplo preenchido** ou inicie um novo orçamento.
2. Informe cliente, serviço, itens e condições comerciais.
3. Confira o total e a prévia, salve o orçamento e atualize seu status.
4. Imprima ou salve como PDF, ou abra a mensagem pré-preenchida no WhatsApp para revisar e enviar.

## Funcionalidades

- Cadastro do nome e telefone do negócio, chave Pix opcional e condição de pagamento.
- Propostas com número sequencial, validade configurável e dados do cliente.
- Itens de serviço ou material com descrição, quantidade, preço unitário e total calculado.
- Observações e prévia da proposta atualizada em tempo real.
- Salvamento automático do perfil e dos orçamentos no navegador.
- Histórico pesquisável, com abertura, edição de status e exclusão de propostas.
- Status controlados manualmente: rascunho, enviado, aprovado e recusado.
- Mensagem de WhatsApp preparada com itens, total, validade e condições informadas.
- Impressão pelo navegador, incluindo a opção “Salvar como PDF”.
- Layout responsivo para desktop e celular.

## Tecnologias

- React 19
- TypeScript 7
- Vite 8
- Lucide React
- HTML e CSS

## Estrutura principal

- `src/App.tsx` — formulário, prévia, histórico e comportamento do aplicativo.
- `src/App.css` e `src/Professional.css` — componentes visuais e layout responsivo.
- `src/index.css` — estilos globais.
- `.github/workflows/deploy.yml` — build e publicação no GitHub Pages.

## Executar localmente

Requer Node.js LTS compatível com a versão do Vite usada pelo projeto.

```bash
git clone https://github.com/lucascolemns-tech/ORCAFACIL_PROJETO.git
cd ORCAFACIL_PROJETO
npm ci
npm run dev
```

Abra o endereço local indicado pelo Vite, normalmente <http://localhost:5173/>.

## Verificações locais

```bash
npm run lint
npm run build
npm run preview
```

`npm run lint` executa o Oxlint. `npm run build` verifica os tipos do TypeScript e gera a versão de produção.

## Dados e privacidade

O aplicativo não tem API ou banco de dados. O perfil comercial e os orçamentos são salvos no `localStorage` do navegador atual. Eles não sincronizam entre navegadores, dispositivos ou a versão local e a versão publicada; limpar os dados do site pode apagá-los.

Ao escolher WhatsApp, o OrçaFácil abre uma mensagem preparada. O usuário precisa conferir o conteúdo e enviar pelo próprio WhatsApp; a aplicação não envia mensagens automaticamente. A impressão usa a janela de impressão do navegador.

Esta versão é uma demonstração. Evite inserir dados pessoais ou informações confidenciais de clientes.

## Limitações conhecidas

- Sem contas de usuário, backend, sincronização ou cópia de segurança na nuvem.
- Sem exportação e importação de orçamentos.
- Status, validade e envio são controlados manualmente; não há lembretes ou notificações.
- O histórico exibe até oito resultados por vez e não tem paginação.
- O aplicativo não processa pagamentos; Pix e condições de pagamento aparecem apenas na proposta e na mensagem.
