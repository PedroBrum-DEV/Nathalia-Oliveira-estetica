# Dra. Nathália Oliveira · Estética e Tricologia (Expo / React Native)

Site de demonstração. Roda na web, no Android e no iOS.

## Como rodar
npm install
npx expo start --web

## Publicar (Vercel)
O vercel.json já configura tudo: build `npx expo export --platform web`, pasta `dist`.

## Onde editar
- src/data.js: dados da clínica, procedimentos e valores (do catálogo), depoimentos, horários (Google Maps) e cores
- WhatsApp: em src/data.js troque `whatsapp: null` por `'5511958487302'` para o agendamento abrir o WhatsApp com a mensagem pronta
- App.js: layout desktop · src/Mobile.js: layout celular
- src/BrilhoIntro.js: abertura com o brilho dourado desenhando o logo
