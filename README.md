# Horários de enfermagem

Aplicação web (um único ficheiro, `index.html`, sem dependências) para elaborar o horário mensal de uma equipa de enfermagem, com os modelos de turnos do ficheiro `Modelo_turnos.odt`.

## Como usar

Abra `index.html` no navegador.

- **Mapa mensal**: escolha um turno na paleta (Nc, N4, M2 … S8) e clique numa célula para o marcar ou desmarcar; arraste para pintar vários dias. Escolha o **posto** a atribuir (Responsável de turno, Arritmologia, Recobro arritmologia). Clique direito, ou a ferramenta **Editar**, abre a célula para mudar turno e posto. A **Borracha** limpa o dia.
- Ao marcar um turno que acaba às 24:00 (S, S2, S8, M50), o turno de continuação (N4 por omissão) é marcado no dia seguinte.
- Totais por colaborador (horas, noites, diferença face às horas/mês definidas) e cobertura por dia às 11:00, 18:00 e 04:00, com aviso de período sem responsável de turno.
- **Alertas**: turnos sobrepostos, descanso abaixo do mínimo, bloco contínuo acima do máximo, demasiados dias seguidos, noites sem continuação, cobertura abaixo do mínimo.
- **Por colaborador**: lista dia / turno / posto(s), como no modelo.
- **Configuração**: turnos (código, horas, cor), colaboradores, postos e regras.
- **Mais**: exportar CSV, cópia de segurança JSON, importar, copiar o mês anterior, limpar o mês, imprimir.
- Feriados nacionais portugueses e fins de semana aparecem assinalados.

Os dados ficam guardados no navegador (localStorage). Faça cópias de segurança em JSON. Dezembro de 2026 vem preenchido com os dados do modelo, como exemplo.
