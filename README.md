# Ignite Teams

Organize players into groups and alternate between two teams.

## Run locally

Install dependencies with `npm install`. Run `npm run check` for TypeScript and `npx expo start` to launch the Metro server. Open the app in a compatible Expo client.

Groups are created with their first player. Records are stored locally on this device.

## Project structure

The native screen in src/ui consumes roster rules from src/domain. The state hook accepts a storage contract and uses AsyncStorage through the infrastructure adapter.

## Verification

Run `node --test tests/*.mjs` on Node 24 and `npm run check`.

<!-- fluxo -->
## Fluxo da aplicação

Crie o grupo Futebol de sábado, adicione Ana ao time A e troque de time. Ao incluir Bia no time B, a lista mostra apenas as jogadoras do time selecionado.

_Interface executada localmente com React Native Web. A captura não inclui recursos nativos, como notificações e alertas do sistema._

| Criação do grupo | Ana no time A | Bia no time B |
| --- | --- | --- |
| <img src="docs/fluxo/1.png" width="310" alt="Criação do grupo"> | <img src="docs/fluxo/2.png" width="310" alt="Ana no time A"> | <img src="docs/fluxo/3.png" width="310" alt="Bia no time B"> |
<!-- /fluxo -->
