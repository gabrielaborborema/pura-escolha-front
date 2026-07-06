# Especificação do Protótipo: Pura Escolha

## Objetivo

Desenvolver um protótipo frontend em React (TypeScript) para uma plataforma de análise nutricional. O backend não existe, todos os dados e navegações devem ser mockados (ex: clicar no login redireciona direto para a Home).

## Stack Tecnológico

- React + TypeScript (Vite)
- Tailwind CSS (para estilização)
- React Router DOM (para navegação)
- Lucide React (para ícones)

## Identidade Visual

- **Primary Color:** Tons de Emerald (Tailwind `emerald-500` a `emerald-700`)
- **Background:** `gray-50` com componentes em `white` e sombras leves (`shadow-sm`).
- **Alerta (Danger):** `red-500` para destaques negativos e ingredientes perigosos.
- **Design System:** Clean, com bordas arredondadas (`rounded-xl` ou `rounded-2xl`), tipografia legível e alto contraste.

## Telas a serem desenvolvidas

1. **Login:**
   - Campos de E-mail e Senha (mockados).
   - Botão "Entrar" que redireciona para a Dashboard Inicial.
   - Link para a tela de Cadastro.

2. **Cadastro:**
   - Campos: Nome, E-mail, Senha, e Checkboxes para Restrições (Ex: Intolerante a Lactose, Celíaco, Diabético).
   - Botão "Criar Conta" que redireciona para a Dashboard Inicial.

3. **Dashboard Inicial (Home):**
   - Header com saudação ("Olá, Usuário") e ícone para a Tela de Perfil.
   - Barra de busca de produtos.
   - Card de "Resumo de Pontos" (Gamificação: Ex: "Você tem 450 pontos").
   - Lista/Grid com 2 produtos mockados clicáveis.

4. **Tela de Perfil:**
   - Exibição dos dados do usuário e suas restrições selecionadas.
   - Opção visual de "Editar" (apenas mock).

5. **Tela do Produto (Dinâmica para 2 cenários):**
   - **Produto 1 (Saudável - Sem Alerta):** Exemplo "Iogurte Natural Proteico". Health Score alto (Nota A ou 90/100). Gráficos de barra simples mostrando macros (Proteína, Carbo, Gordura).
   - **Produto 2 (Não Saudável - Com Alerta):** Exemplo "Biscoito Recheado". Health Score baixo (Nota D ou 30/100). Deve exibir um Banner em vermelho avisando "Contém Glúten e Excesso de Açúcar" (simulando a restrição do usuário).

## Regras de Implementação

- Crie os componentes de forma modular na pasta `src/components`.
- As páginas devem ficar na pasta `src/pages`.
- Crie um arquivo `src/mocks/data.ts` para armazenar os dados dos 2 produtos e do usuário.
- O código deve ser limpo, sem warnings e seguir boas práticas de componentização do React.
