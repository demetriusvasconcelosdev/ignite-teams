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

Nomeie o grupo, escolha o time e inclua a jogadora. A contagem é atualizada e o nome fica disponível para remoção.

_Capturas da interface com React Native Web. Recursos nativos do dispositivo não foram exercitados._

| Grupo e seleção de time | Ana no time A do futebol de sábado |
| --- | --- |
| <img src="docs/fluxo/1.png" width="310" alt="Grupo e seleção de time"> | <img src="docs/fluxo/2.png" width="310" alt="Ana no time A do futebol de sábado"> |
<!-- /fluxo -->
