# OrçaFácil

Aplicação web para prestadores de serviço criarem, enviarem e acompanharem orçamentos profissionais.

## Demonstração

Após a publicação pelo GitHub Pages, a demonstração ficará disponível em <https://lucascolemns-tech.github.io/ORCAFACIL_PROJETO/>.

## Funcionalidades

- Cadastro dos dados do negócio, telefone, chave Pix e condição de pagamento.
- Criação de propostas com número, validade, itens, quantidades e valores em reais.
- Prévia do documento e impressão/salvamento como PDF.
- Mensagem de orçamento preparada para WhatsApp.
- Histórico pesquisável, status manual e armazenamento local no navegador.
- Exemplo preenchido para testar a experiência rapidamente.
- Layout adaptável a celular e desktop.

## Tecnologias

React, TypeScript, Vite, Lucide React e CSS.

## Executar localmente

Requer Node.js LTS.

```bash
npm install
npm run dev
```

Abra o endereço local indicado pelo Vite.

## Publicação

O workflow em `.github/workflows/deploy.yml` compila e publica o site no GitHub Pages a cada envio para `main`. No repositório, habilite **Settings → Pages → Build and deployment → GitHub Actions**.

## Armazenamento e limites atuais

Os dados ficam no `localStorage` do navegador. Eles não são enviados a um servidor, não sincronizam entre dispositivos e podem ser apagados ao limpar os dados do navegador. O botão do WhatsApp abre uma mensagem preenchida; o usuário ainda precisa revisar e enviar a mensagem no WhatsApp. Não use dados reais de clientes nesta versão de demonstração.

## Próximos passos

- Adicionar sincronização segura entre dispositivos e cópia de segurança.
- Permitir marca/logo e dados comerciais completos na proposta.
- Coletar feedback de prestadores e priorizar melhorias a partir do uso real.
