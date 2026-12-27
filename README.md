# Horários de enfermagem

Aplicação web gratuita (`index.html`, sem dependências nem servidor; `manifest.webmanifest`, `sw.js` e `icons/` servem só para a instalar) para gerir os horários de uma equipa de enfermagem, com os modelos de turnos do ficheiro `Modelo_turnos.odt`.

## Abrir pelo ícone no computador

- **Pela app Claude para computador (Windows ou Mac)**: abra o artefacto “Horários de enfermagem” e carregue em **Instalar no computador** (no cabeçalho) ou em *Install as app* no menu do artefacto. Fica com janela e ícone próprios no menu Iniciar / ambiente de trabalho (Windows) ou na pasta Aplicações (Mac).
- **Pelo site (recomendado)**: abra https://alexandrerebeloproject.github.io/Hor-rios/ no Chrome ou Edge e carregue em **Instalar aplicação**, no cabeçalho. Se o botão não aparecer, *Mais → Instalar aplicação…* mostra os passos para o seu navegador (também iPhone e Android). Depois de instalada, abre sem internet e atualiza-se sozinha quando houver ligação.
- **Sem instalar**: guarde este `index.html` numa pasta, clique com o botão direito → *Enviar para* → *Ambiente de trabalho (criar atalho)*.

Os dados de cada forma de abrir ficam separados: para passar de uma para a outra use *Mais → Cópia de segurança (JSON)* e *Importar*.

## Áreas da aplicação

- **Mapa mensal**: escolha um turno (Nc, N4, M2 … S8) ou uma ausência (férias, folga, formação…) na paleta e clique ou arraste na grelha colaboradores × dias. Pode atribuir um posto (Responsável de turno, Arritmologia, Recobro arritmologia). Clique direito abre a célula; clique no nome abre a ficha do colaborador. Mostra horas feitas, horas devidas, saldo e noites, e a cobertura às 11h, 18h e 04h.
- **Por colaborador**: lista dia / turno / posto(s), como no modelo, com a tipologia e as condições de cada um.
- **Equipa**: todos os colaboradores, com a **ficha** de cada um:
  - nº, nome, categoria, **tipologia de horário**, horas semanais, redução diária (amamentação, estatutos), horas do mês fixas;
  - **condições**: não faz noites, não trabalha ao fim de semana/feriado, folgas fixas, máximo de noites, turnos permitidos, postos em que pode trabalhar, observações.
  - **condições específicas**, quantas forem precisas: não pode fazer, só pode fazer, no máximo (por mês, semana ou dias seguidos), turno fixo, não trabalhar com um colega, prefere, evitar. Cada uma aceita um ou vários turnos, períodos ou postos (ex.: fixo M53 ou T29) e pode limitar-se a dias da semana, feriados e datas. Contam nos alertas e na geração automática.
- **Serviço e regras**:
  - nome e **nuances do serviço** (notas que aparecem por cima do mapa);
  - **necessidades do serviço**: mínimo de enfermeiros por período (manhã/tarde/noite), por posto e por tipo de dia (todos, dias úteis, fins de semana e feriados);
  - **tipologias de horário** (Rotativo 35h, Rotativo 40h, Rotativo sem noites, Fixo de manhã… editáveis): horas semanais, faz noites, faz fins de semana, turnos permitidos;
  - turnos, ausências (que descontam ou não horas), postos e regras gerais (descanso mínimo, bloco máximo, dias seguidos).

## Gerar proposta

O botão **Gerar proposta…** (no mapa mensal) preenche o mês automaticamente:

1. cobre primeiro as noites e depois as manhãs e as tardes de cada dia, até aos mínimos das **necessidades do serviço**, incluindo os postos exigidos (ex.: responsável de turno);
2. opcionalmente, **completa as horas devidas** de cada colaborador, reforçando os dias e períodos com menos pessoas;
3. respeita a ficha de cada um (tipologia, turnos permitidos, sem noites, sem fins de semana, folgas fixas, máximo de noites, postos), as ausências, o descanso mínimo, o bloco máximo, os dias seguidos e, se escolhido, um dia livre depois de cada noite;
4. equilibra horas, noites e fins de semana entre a equipa.

Escolhe-se o turno de manhã, de tarde e o par da noite (ex.: S na véspera + N4), se mantém o que já está marcado e quem entra. No fim mostra o que ficou por cobrir. Cada geração é diferente; “Desfazer” volta atrás.

## Alertas

Turnos sobrepostos, descanso abaixo do mínimo, bloco contínuo acima do máximo, dias seguidos a mais, noite sem continuação, turno em dia de ausência, noites ou fins de semana em quem não os faz, folga fixa trabalhada, turno fora da tipologia, posto não habilitado, excesso de noites, e cobertura do serviço abaixo do mínimo.

Horas devidas no mês = dias úteis (sem feriados nem ausências que descontam) × (horas semanais ÷ 5 − redução diária). Os feriados nacionais portugueses são calculados automaticamente.

## Dados

Os dados ficam no navegador (localStorage). Use **Mais → Cópia de segurança (JSON)** para guardar e **Importar** para restaurar ou passar para outro computador. **Exportar mês (CSV)** abre no Excel/LibreOffice. A aplicação começa vazia: crie a equipa em **Equipa** ou importe uma cópia de segurança.
