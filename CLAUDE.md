# Sub 30: app de treino (corrida + força + sono)

App pessoal de treino do Abner, em PT-BR. Hoje é um PWA de arquivo único publicado no GitHub Pages:
https://abnersouzads.github.io/sub30/ (instalado na tela de início do iPhone).

> Este repositório é **público**. Não commitar dados pessoais, de saúde, chaves ou o arquivo de contexto pessoal (`CONTEXTO-PESSOAL.md`, que está no `.gitignore`).

## Estrutura

- `src/app.js`: app inteiro (estado, plano, telas, GPS, player de força, sono, Strava, sync)
- `src/fig.js`: motor de animação dos exercícios (boneco 2D com cinemática inversa em canvas). Cada exercício tem as poses `A` e `B` em coordenadas "para cima" (x, altura acima do chão).
- `src/app.css`: estilos (light/dark com `light-dark()`; corrida coral `--run`, força violeta `--str`, sono azul `--slp`)
- `src/template.html`: casca HTML com os marcadores `/*CSS*/`, `/*FIG*/` e `/*APP*/`
- `build.py`: monta o `index.html`. `python3 build.py` para o Pages; `python3 build.py --claude` gera `claude.html` para o artefato do Claude
- `index.html`: arquivo gerado. **Não editar direto**: edita `src/` e roda o build
- `icon.png`, `icon-512.png`, `manifest.json`: PWA

Deploy: commit + push na `main`. O Pages publica em 1 a 2 min. No iPhone é preciso fechar o app no seletor e abrir de novo.

## Decisões técnicas

- **Dados**: `localStorage` (`sub30`) + espelho no IndexedDB + `navigator.storage.persist()`. Sync opcional com Supabase (tabela `sub30_state`, uma linha por código de sincronização, RLS pelo header `x-sync-key`). Dentro do Claude usa `claude.use('db')`. O campo `S.t` (timestamp) decide qual versão vence.
- **GPS**: `watchPosition` + filtro de Kalman + distância pela velocidade Doppler (`coords.speed`) quando existe. Descarta precisão acima de 25 m. A corrida em andamento é salva a cada 5 s em `sub30_run` e pode ser retomada.
  Limite: o iOS pausa o GPS de app web com a tela bloqueada, então o app mantém a tela acesa (Wake Lock).
- **Mapa**: Leaflet 1.9.4 (cdnjs) com tiles do OpenStreetMap e fallback CARTO. Só fora do Claude (o CSP do Claude bloqueia).
- **Dentro do Claude** (`IN_FRAME`): sem GPS, sem mapa, sem fetch externo.
- **Strava**: o conector oficial exige assinatura. O app importa o `activities.csv` da exportação gratuita da conta.

## Modelo de dados (`S`)

`{v:2, settings:{cur5k, goal, base, hist[]}, runs[], strava[], strength:{data:{w, start, end, done, ex:{exId:[{kg,reps,secs,ok}]}}}, sleep:{data:{bed, wake, h, q, e, s, n}}, t}`

## Plano atual

8 semanas, de 27/11/2026 até a prova de 5K em 16/01/2027. Meta: abaixo de 30:00 (base de 35:00).
Corrida ter/qui/sáb (sábado é o longão), força seg/qua/sex. Ritmos derivam de `settings.cur5k` e se atualizam com os testes de 5K (28/11 e 26/12).

## Backlog (ordem de prioridade)

1. **Força no formato real**: o Abner treina dividindo por grupo muscular (costas na quarta, peito na sexta etc.) em máquinas Cimerian numeradas da academia. Trocar o modelo A/B/C por uma divisão configurável e um catálogo de máquinas (número, nome, vídeo do QR code). Incremento de carga de 2,5/5 kg. Tirar prancha e face pull (ele não gosta); core alternativo: abdominal na máquina, elevação de pernas. Dia de perna nunca na véspera de longão ou tiro.
2. Importar o log de força de 27/11 (ver o contexto pessoal) como histórico "anterior".
3. Notificações e lembretes (água, check-in de sono, treino). Em PWA no iOS só existe Web Push com servidor; no app nativo usar notificações locais.
4. Alimentação e hidratação: refeições do plano do nutricionista, pré e pós-treino, contador de água.
5. Módulo de saúde/medicação (detalhes no contexto pessoal, que não vai pro repositório).
6. App nativo iOS (provavelmente Expo/React Native reaproveitando a lógica) e Supabase como backend.
7. Futuro: produto com assinatura e IA montando planos personalizados.
