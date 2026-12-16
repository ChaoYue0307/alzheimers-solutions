# Candidatos a medicamento de baixo custo contra a doença de Alzheimer: dossiê de evidências e caminho para a verificação

Data: 16 de dezembro de 2026 | Versão 1.0 | Duas rodadas de busca multiagente e verificação adversarial, com posterior revisão por quatro agentes revisores

> **Leia antes de continuar**: este documento é uma revisão de evidências de pesquisa, não uma orientação médica. Nenhum dos medicamentos ou doses citados deve ser tomado por conta própria; discuta com o seu médico qualquer decisão sobre medicamentos. Os números vêm de literatura científica e de bases de registro consultadas em tempo real e passaram por uma verificação independente na segunda rodada, mas os redatores (agentes de IA) não leram cada artigo na íntegra, e ainda pode haver erros (ver a seção 7).

---

## Conclusões em uma página

> Os termos e as abreviações usados no texto são explicados na seção 0.

1. **Até hoje, nenhum medicamento de baixo custo foi comprovadamente capaz de desacelerar a progressão da doença de Alzheimer (DA) já diagnosticada.** As duas rodadas de busca abrangeram mais de uma centena de medicamentos, vacinas, suplementos e abordagens não medicamentosas, e chegaram à mesma conclusão.
2. **Mesmo os medicamentos caros são apenas marginalmente eficazes.** Em 18 meses, o lecanemabe reduziu a piora em apenas 0,45 ponto em relação ao placebo (a escala CDR-SB tem pontuação máxima de 18). Em 2026, uma revisão da Cochrane (organização internacional de medicina baseada em evidências) reuniu 17 ensaios de 7 anticorpos (5 deles já tinham fracassado havia muito tempo) e concluiu que havia “quase nenhuma diferença” (certeza da evidência baixa); vários artigos revisados por pares contestaram esse agrupamento. Considerando apenas o lecanemabe e o donanemabe, o efeito é real, mas pequeno, e há risco de edema cerebral e de hemorragia cerebral; se pacientes em fase inicial devem usá-los é algo a ser ponderado com um médico especialista. A magnitude do efeito dos anticorpos é, em si, pequena: para igualá-la, um medicamento de baixo custo teria de alcançar de forma consistente cerca de 0,5 ponto em todos os pacientes, sem edema nem hemorragia cerebral, e uma diferença desse tamanho pode não ser perceptível para pacientes e familiares; até hoje nenhum medicamento de baixo custo conseguiu isso.
3. **O custo não está nos comprimidos em si, mas na comprovação.** O preço da metformina nas compras centralizadas por volume (VBP, o sistema chinês de compras nacionais em grande volume, que reduz os preços dos medicamentos) é de 0,015–0,03 yuan por comprimido, e o carbonato de lítio custa cerca de 8–16 yuans por mês, mas um preço baixo não significa que o medicamento possa ser tomado por conta própria. O que é caro é o ensaio clínico: para detectar uma desaceleração de 25%, cada grupo precisa de cerca de 650 pessoas acompanhadas por 18 meses. Por isso, “criar um medicamento de baixo custo” significa, na prática: **escolher bem um medicamento antigo e, depois, realizar o ensaio.**
4. **Hoje, só há evidência de ensaios randomizados para dois tipos de medicamento de baixo custo, e nenhum deles é uma cura** (as intervenções de estilo de vida, de efeito muito pequeno, estão no Nível 2): reduzir a pressão arterial de quem não a tem bem controlada (para prevenir demência: em um ensaio chinês, cerca de 1,1% contra 1,3% ao ano desenvolveram demência, 15% a menos em termos relativos, e cerca de 7% a menos quando vários ensaios foram reunidos; não há evidência para quem já tem a doença nem para quem já está com a pressão na meta); e a donepezila e a memantina (aliviam os sintomas; 10–26 yuans por mês).
5. **Os candidatos que mais merecem ser testados em ensaios** (nenhum foi comprovado como eficaz; não se recomenda tomá-los por conta própria, e o lítio é especialmente perigoso): metformina e carbonato de lítio em baixa dose (medicamentos de prescrição de baixo custo); benfotiamina (o preço e a situação de aprovação na China não foram encontrados); butilftalida (já comercializada; custo mensal estimado em algumas centenas de yuans, não verificado). Em seguida vêm o benzoato de sódio (não há medicamento oral aprovado), as vitaminas do complexo B para pessoas com homocisteína alta e a mirodenafila (AR1001; não aprovada para a DA, sem preço); a vitamina E e os anti-hipertensivos da classe das sartanas (bloqueadores do receptor de angiotensina, BRA) ficam depois destes.
6. **Uma longa lista de opções populares foi descartada por ensaios randomizados, ou mostrou-se prejudicial, para prevenir ou tratar a DA (4a)**: semaglutida, estatinas iniciadas tardiamente para proteger o cérebro, aspirina, anti-inflamatórios não esteroides (AINEs; uma classe de analgésicos, não de antibióticos), valaciclovir, óleo de peixe, adesivos de nicotina e outros; o uso prolongado de doses altas de valaciclovir e de deferiprona chegou a piorar a cognição. Outras opções não têm evidência controlada ou já não podem ser compradas (4b). **Isso vale apenas para o uso com o objetivo de “proteger o cérebro”: quem toma esses medicamentos conforme prescrição médica por causa de doença cardiovascular, diabetes, herpes-zóster, sintomas da menopausa etc. (estatinas, aspirina, hipoglicemiantes, antivirais, terapia hormonal etc.) não deve interromper o uso por conta própria por causa desta tabela; consulte primeiro o seu médico.**
7. **Projetar uma molécula nova do zero não é realista para indivíduos ou pequenas equipes sem laboratório.** Os dados do setor indicam cerca de US$ 5,7 bilhões e 13 anos ou mais para cada medicamento aprovado para a DA, com uma taxa histórica de fracasso de 99,6%.
8. **O que você pode fazer agora está na seção 6**: para um familiar, primeiro confira com o médico a pressão arterial, os medicamentos sintomáticos, a visão e a audição; para impulsionar um medicamento de baixo custo, procure um hospital terciário de grau A (sanjia, a categoria hospitalar mais alta da China) para fazer parceria em um ensaio; para trabalhar com computação, faça triagem virtual.

---

## 0. O que este dossiê pode e não pode fazer

| Não pode | Pode |
|---|---|
| Sintetizar medicamentos, fazer experimentos em animais ou ensaios em humanos | Passar em revista as evidências de todo o mundo e apontar qual caminho tem mais chance de dar certo |
| Garantir que qualquer medicamento candidato funcione | Desenhar ensaios capazes de provar que ele funciona (ou que não funciona) |
| Substituir o médico na orientação sobre o uso de medicamentos | Fazer trabalho computacional (triagem virtual, reanálise de dados) e entregá-lo a equipes com estrutura de laboratório |

**Termos de uso frequente**

- **CDR-SB**: pontuação total da Escala de Avaliação Clínica da Demência (CDR, soma das caixas), de 0 a 18 pontos; quanto maior, pior. **Desfecho primário**: a medida definida previamente pelo ensaio para decidir se ele teve êxito ou fracassou. **ADAS-Cog**: escala cognitiva com pontuação máxima de 70 (versão de 11 itens) ou 85 (versão de 13 itens); quanto maior, pior; uma variação de 2–3 pontos costuma ser considerada pequena.
- **CCL**: comprometimento cognitivo leve (MCI, na sigla em inglês); a pessoa consegue, em geral, cuidar de si no dia a dia, e parte dos casos evolui para demência. **Medicamentos sintomáticos**: medicamentos que apenas aliviam os sintomas, como os **inibidores da colinesterase** (a família da donepezila).
- **ECR**: ensaio clínico randomizado e controlado (RCT, na sigla em inglês). **Meta-análise**: reunir vários ensaios e analisá-los de novo em conjunto. **HR / RR / OR**: três tipos de “razão de risco” (razão de riscos instantâneos, risco relativo e razão de chances); um valor abaixo de 1 indica redução do risco, de modo que um RR de 0,85 significa cerca de 15% a menos; os números entre parênteses são o **intervalo de confiança** (IC) de 95%, e, se ele incluir o 1, o resultado não é considerado significativo. **n**: número de pessoas. **P**: um valor abaixo de 0,05 costuma ser considerado significativo. **Desvio-padrão**: o grau de variação entre os indivíduos. **Poder**: a probabilidade de o ensaio conseguir detectar o efeito quando o medicamento realmente funciona.
- **Ensaio de plataforma / braço de tratamento**: vários medicamentos compartilham um único grupo placebo, e cada medicamento é chamado de “braço”. **Experimento natural**: uma política que, por acaso, divide as pessoas em dois grupos de condições semelhantes, mas sem alocação aleatória. **Comparador ativo**: o grupo de controle recebe outro medicamento ou vacina eficaz.
- **Preprints** e **comunicados à imprensa / relatos de congressos**: nenhum deles passou por **revisão por pares** (publicação somente após avaliação por especialistas independentes), e os detalhes costumam ser incompletos.
- **ARIA**: edema cerebral (ARIA-E) ou micro-hemorragias que os anticorpos podem causar. **APOE4**: o genótipo de maior risco genético para a DA. **TFGe**: taxa de filtração glomerular estimada (eGFR, na sigla em inglês), uma estimativa da função renal; quanto menor, pior. **VBP**: compras nacionais centralizadas de medicamentos em grande volume, na China, que reduzem drasticamente os preços. **Pesquisa clínica iniciada pelo investigador**: pesquisa iniciada pelos próprios hospitais e médicos, sem a finalidade de registro de medicamento.
- **p-tau217**: um fragmento da proteína tau presente no sangue; um exame de sangue pode substituir o caro exame de imagem por PET cerebral para confirmar a patologia da DA; é usado apenas como auxílio diagnóstico em pessoas com sintomas e não é adequado para o rastreamento de pessoas saudáveis.
- **Randomização mendeliana (MR)**: uso das diferenças genéticas com que as pessoas nascem para simular o “uso do medicamento por toda a vida”, a fim de julgar relações de causa e efeito.

---

## 1. Quão alto é o padrão de referência para “eficaz”?

| Medicamento | Efeito | Principais riscos | Preço na China |
|---|---|---|---|
| Lecanemabe (anticorpo antiamiloide) | CDR-SB piorou 0,45 ponto a menos (IC 95% 0,23–0,67), 18 meses, n=1.795 | Edema cerebral (ARIA-E) 12,6%; no mundo real, qualquer ARIA (edema cerebral ou micro-hemorragias), na análise agrupada, cerca de 15% (cerca de 10% na Ásia, até 25% em algumas coortes dos EUA), cerca de 1,3% com sintomas, cerca de 34% em homozigotos para APOE4; hemorragia cerebral fatal rara | 2.508 yuans/frasco-ampola, cerca de 130.000–196.000 yuans/ano; não consta da Lista Nacional de Medicamentos Reembolsáveis (NRDL, a lista de medicamentos cobertos pelo seguro médico básico da China) de 2026 |
| Donanemabe (mesma classe) | Piorou 0,70 ponto a menos, 76 semanas | Edema cerebral 24% | Sem preço oficial; cotações de farmácias de 5.500–6.990 yuans/frasco-ampola; custo estimado no primeiro ano de 250.000–320.000 yuans |
| Donepezila (medicamento sintomático) | ADAS-Cog melhorou cerca de 2,7 pontos (6 meses); não altera o curso da doença; sem efeito no CCL | Maior risco de síncope (HR 1,76), bradicardia (batimentos cardíacos lentos); quem já a toma não deve interromper o uso por conta própria (ver Nível 1) | VBP 0,44 yuan/comprimido, cerca de 13–26 yuans/mês |
| Memantina (medicamento sintomático) | Benefício pequeno na fase moderada a grave; sem efeito na fase leve | Boa tolerabilidade | VBP 0,16 yuan/comprimido, cerca de 10 yuans/mês |

Alguns pontos complementares:

- O efeito dos anticorpos fica abaixo da “diferença mínima clinicamente importante” de uso comum (a menor mudança que pacientes e familiares conseguem perceber; cerca de 1 ponto na fase de CCL). Em 2026, o Comitê Federal Conjunto da Alemanha (G-BA) concluiu que os dois anticorpos “não comprovaram benefício adicional” (em comparação com o melhor tratamento de suporte nas pessoas com CCL e com os inibidores da colinesterase nas pessoas com demência leve); em 10 de dezembro, o fabricante e as seguradoras chegaram a um acordo confidencial de preço, e o lecanemabe continua sendo vendido na Alemanha.
- Em junho de 2026, a China aprovou um novo medicamento sintomático, o succinato de octa-hidroaminoacridina (octohydroaminoacridine succinate; em chinês, 琥珀酸安维吖啶; nome comercial Maoantong, 耄安通), que também é um inibidor da colinesterase e já foi incluído na NRDL de 2026; os dados de fase 3 ainda não foram publicados.
- **Em 2025–2026, quase tudo foi fracasso**: a semaglutida oral (dois ensaios de fase 3, n=3.808) e vários medicamentos novos, como simufilam, ALZ-801 (isto é, valiltramiprosate), diranersen e emestedastat, não atingiram o desfecho primário; a blarcamesine foi retirada depois que o órgão regulador europeu de medicamentos recomendou a recusa da aprovação; o oligomanato de sódio (GV-971), de origem chinesa, deixou de ser produzido depois que o seu certificado de registro venceu em novembro de 2024, e em agosto de 2025 a NMPA (Administração Nacional de Produtos Médicos da China, o órgão regulador de medicamentos do país) negou o seu pedido complementar.

---

## 2. Quadro-resumo por níveis

A pontuação (de 1 a 10; quanto mais alta, mais merece atenção) combina a força da evidência causal, o tamanho do efeito, a segurança em idosos e o preço e a acessibilidade. Uma pontuação de 8 ou mais exige evidência causal reprodutível em humanos, e **nenhum item atinge 8 atualmente.** As pontuações são julgamentos, e não resultados de cálculo, e incluem o preço, de modo que não podem ser comparadas entre os níveis: um 4 no Nível 3 significa apenas “vale a pena fazer um ensaio” e é muito menos confiável do que o 5 da memantina.

### Nível 1: com evidência de ensaios randomizados e de baixo custo

| Intervenção | Pontuação | Melhor evidência | Contra-argumento mais forte | Custo |
|---|---|---|---|---|
| Tratar a hipertensão arterial não controlada, com meta abaixo de 130/80 (a evidência vem de pessoas com idade média de 63 anos e capazes de cuidar de si; a meta deve ser flexibilizada em pessoas frágeis ou com 80 anos ou mais, ver 3.1) | 7 | Ensaio CRHCP na China rural: n=33.995, 4 anos, demência por todas as causas RR 0,85 (0,76–0,95); SPRINT-MIND: CCL HR 0,81 | Apenas um ensaio sem cegamento atingiu significância, e o desfecho foi “demência por todas as causas”, e não DA; não há evidência para quem já tem a doença | Anlodipino 0,05–0,2 yuan/comprimido |
| Donepezila / memantina | 6 / 5 | Várias revisões da Cochrane; o efeito é reprodutível | Apenas aliviam os sintomas, o efeito é pequeno e não alteram o curso da doença; mas quem já os toma e os tolera não deve interromper o uso por conta própria (ensaio de suspensão DOMINO-AD, pacientes com doença moderada a grave: após a suspensão da donepezila, o risco de ingresso em casa de repouso no primeiro ano praticamente dobrou, HR 2,09); em caso de tontura, desmaio ou batimentos cardíacos lentos demais, procure atendimento médico | 10–26 yuans/mês |

### Nível 2: baixo custo, baixo risco, com razões independentes para serem feitos de qualquer forma; efeito de proteção do cérebro ainda indefinido

| Intervenção | Pontuação | Melhor evidência | Contra-argumento mais forte |
|---|---|---|---|
| Cirurgia de catarata, aparelhos auditivos | 5 | Coorte de cirurgia de catarata: demência HR 0,71 (0,62–0,83) | Toda a evidência sobre a catarata é observacional; os dois ECR de aparelhos auditivos (ACHIEVE e o CHOICE, da China) não atingiram o desfecho primário |
| Exercício estruturado e estilo de vida multidomínio | 5 | FINGER e U.S. POINTER: dois ECR positivos | Efeito muito pequeno (0,02–0,03 desvio-padrão por ano); nenhum ensaio mostrou redução de casos de demência |
| Treinamento cognitivo | 5 | Ensaio ACTIVE, seguimento de 20 anos: treinamento de velocidade com sessões de reforço, demência HR 0,75 | O benefício só apareceu em um subgrupo definido depois da randomização |
| Vacina contra herpes-zóster | 4–5 | Experimento natural no País de Gales: 3,5 pontos percentuais a menos de diagnósticos de demência em 7 anos (cerca de 20% em termos relativos) | Uma análise semelhante na Inglaterra não mostrou efeito; os ensaios randomizados só terão resultados em 2029–2030 (ver 3.2) |
| Uso doméstico de aparelho de pressão positiva contínua nas vias aéreas (CPAP) por pessoas com apneia do sono | 4 | Estudos controlados não randomizados e estudos de coorte | Ainda não há ensaio randomizado concluído |

### Nível 3: os candidatos que mais merecem ser testados em ensaios (nenhum foi comprovado; não se recomenda tomá-los por conta própria)

A tabela abaixo apenas indica quais medicamentos merecem ensaios; não é uma sugestão para que indivíduos os experimentem, pois tomá-los por conta própria envolve riscos reais, sobretudo no caso do lítio. Entre os que têm a mesma pontuação 4, a ordem segue a força do sinal obtido nos ensaios e a existência de resultados novos recentes.

| Candidato | Pontuação | Melhor evidência | Contra-argumento mais forte | Preço e acessibilidade | Próximo marco importante |
|---|---|---|---|---|---|
| Metformina | 4 | ECR piloto com 80 pessoas, parcialmente positivo; seguimento do DPPOS (preprint): demência OR 0,40, aparentemente 60% a menos | Sem revisão por pares, com pouquíssimos casos (cerca de 33 no subgrupo); dois estudos genéticos tiveram resultados opostos; a semaglutida também foi favorecida por evidência observacional e fracassou na fase 3 | Baixo custo: medicamento de prescrição, preço de VBP de 0,015–0,03 yuan/comprimido; quem não tem diabetes não deve tomá-la por conta própria | MAP (n=326) aguardando publicação; AD-SMART 2030–31 |
| Carbonato de lítio em baixa dose | 4 | ECR de São Paulo (n=61, 2 anos): benefício no CDR-SB | O ensaio independente LATTICE (n=80) não atingiu nenhum dos seis desfechos primários (os idosos muitas vezes não alcançam o nível-alvo de lítio no sangue, a litemia); resultados divergentes, sem replicação | Baixo custo: medicamento de prescrição, cerca de 8–16 yuans/mês (0,25 g × 100 comprimidos custam cerca de 25–52 yuans, fonte relativamente fraca); faixa de segurança estreita, não deve ser tomado por conta própria | Ainda não há ensaio de grande porte |
| Benfotiamina | 4 | Piloto com 70 pessoas: menor piora no CDR (p=0,034) | Desfecho primário não atingido (p=0,125) | Cerca de US$ 21–42 por mês nos EUA; preço e situação de aprovação na China não encontrados | BenfoTeam (n=406), depois de dezembro de 2027 |
| Butilftalida (NBP) | 4 | Ensaio EBMCI (n=270, CCL devido à DA, 12 meses): diferença de 2,04 pontos no ADAS-cog12 | Mais de dois anos depois, ainda só há um resumo de congresso; há relatos de alteração da função hepática | Já comercializada (indicação para AVC); custo estimado em algumas centenas de yuans/mês, não verificado | É necessária uma replicação multicêntrica independente |
| Mirodenafila (AR1001) | 4 | Fase 3, população em monoterapia (n=604): CDR-SB piorou 0,44 ponto a menos | A população total (n=1.535) não atingiu a meta; apenas comunicado à imprensa; os direitos de desenvolvimento pertencem à AriBio/Fosun, situação da patente não verificada | Não pode ser comprada: indicação para a DA não aprovada, sem preço | É necessário um segundo ensaio |
| Benzoato de sódio | 4 | Análise conjunta de 3 ECR (n=306, DA leve): diferença de 2,13 pontos no ADAS-cog, com o efeito vindo principalmente de um dos ensaios pequenos | Todos de uma mesma equipe de Taiwan; o benefício no CCL só foi visto em mulheres; outro ensaio de 6 semanas com 97 pessoas não mostrou efeito | Sem medicamento oral aprovado; não compre por conta própria matéria-prima de grau alimentício | É necessária uma replicação independente |
| Vitaminas do complexo B (somente para CCL com homocisteína elevada) | 4 | VITACOG: velocidade de atrofia cerebral de 0,76% contra 1,08% ao ano | Ensaio independente de replicação em Hong Kong (n=279): sem efeito nos desfechos clínicos | Baixo custo, isento de prescrição, preço não verificado; não tomar por conta própria, é preciso antes uma avaliação médica | É necessário um ensaio multicêntrico |
| Vitamina E 2.000 UI/dia (demência leve a moderada por DA) | 4 | TEAM-AD (n=613): declínio mais lento da funcionalidade no dia a dia | Ninguém a replicou em 12 anos; sem efeito na cognição; 97% eram homens; sinal de AVC hemorrágico | Isento de prescrição, preço não verificado; não tomar por conta própria, e, em especial, quem usa anticoagulantes não deve tomá-la | É necessária uma replicação independente |
| Candesartana e outros anti-hipertensivos da classe dos BRA | 4 | Dois ensaios pequenos de fase 2 mostraram um sinal | Cinco ensaios grandes (mais de 50.000 pessoas no total) não mostraram efeito nos desfechos cognitivos | Medicamentos de prescrição de baixo custo (losartana cerca de 22–30 yuans/mês, catálogo de Guangdong de 2021; preço da candesartana não verificado); não são medicamentos para tratar a DA | É necessário um ensaio em pessoas com diagnóstico confirmado por biomarcadores |
| Homotaurina / ALZ-801 (apenas homozigotos para APOE4) | 3 | Fase 3: nominalmente significativo em um subgrupo com CCL | Os desfechos primários das duas gerações do medicamento fracassaram | Não pode ser comprado: não comercializado | ORION-E4 (ainda não registrado) |

**Opções comuns com pontuação 3** (a evidência não é suficiente para recomendá-las):

| Opção | Evidência e problemas |
|---|---|
| Probióticos | Análise conjunta de 10 ECR (n=739): os testes cognitivos melhoraram, mas com certeza muito baixa e sem desfecho de conversão para demência; uma meta-análise positiva anterior foi retratada |
| Huperzina A (sintomática) | A maioria dos ensaios tem alto risco de viés, e o único ensaio de fase 2 rigoroso, nos EUA (n=210), não atingiu o desfecho primário; pertence à mesma classe de inibidores da colinesterase que a donepezila e a octa-hidroaminoacridina, portanto não deve ser combinada com elas (os riscos de bradicardia e de síncope se somam) |
| Extrato de ginkgo (sintomático) | Revisão da Cochrane de 2026: possível benefício de pequeno a moderado na fase de demência (certeza baixa), quase nenhum efeito na fase de CCL; os resultados positivos vêm, em sua maioria, de ensaios com participação de fabricantes |

Também têm pontuação 3: levetiracetam, atomoxetina, triglicerídeos de cadeia média (óleo de TCM) e o multivitamínico diário. O orotato de lítio tem pontuação 2; o motivo está em 3.4.

### Nível 4: não vale a pena gastar dinheiro para proteger o cérebro

**As tabelas abaixo avaliam apenas um uso, o de “prevenir ou tratar a doença de Alzheimer”. Quem está tomando, por causa de outras doenças (doença cardiovascular, diabetes, infecção, sintomas da menopausa etc.), qualquer um desses medicamentos (como estatinas, aspirina, hipoglicemiantes, antivirais, terapia hormonal) não deve interromper o uso por conta própria por causa destas tabelas; consulte primeiro o seu médico.**

#### 4a Descartados por ensaios randomizados ou com dano demonstrado

| Intervenção | Resultado |
|---|---|
| Semaglutida oral | Dois ensaios de fase 3 (n=3.808, 104 semanas): sem diferença no CDR-SB; a liraglutida também não atingiu o desfecho primário |
| Estatinas iniciadas tardiamente (para proteger o cérebro) | STAREE (n=9.971): desfecho composto de morte, demência ou incapacidade, HR 0,94 (0,84–1,05), sem efeito; o resultado para demência isoladamente não pôde ser verificado; PREVENTABLE (20.000 pessoas) aguarda publicação. Tomá-las por motivo cardiovascular continua sendo benéfico |
| Aspirina, anti-inflamatórios não esteroides (AINEs: analgésicos como naproxeno e celecoxibe, não antibióticos) | Vários grandes ensaios de prevenção não mostraram efeito, e o risco de sangramento aumentou |
| Valaciclovir, deferiprona | Em ambos, a cognição foi **pior** do que com placebo. VALAD (valaciclovir, n=120, 78 semanas, 4 g por dia): o ADAS-Cog piorou 3,93 pontos a mais; isso difere do curso curto usado no herpes-zóster |
| Minociclina, doxiciclina, rifampicina, hidroxicloroquina, etanercepte, oxiracetam, idebenona | ECR sem efeito (os três primeiros foram avaliados em dois ECR maiores) |
| Óleo de peixe / DHA | Evidência de alta qualidade mostra ausência de efeito; mais de 1 g por dia aumenta o risco de fibrilação atrial |
| Vitamina D, curcumina, resveratrol, espermidina | ECR sem efeito (para curcumina e espermidina, apenas ensaios pequenos); o grupo do resveratrol perdeu mais volume cerebral |
| Adesivos de nicotina, cromoglicato de sódio + ibuprofeno, pioglitazona, insulina intranasal | Nicotina: MIND (n=348, 2 anos, divulgado em setembro de 2026) sem efeito; cromoglicato de sódio mais ibuprofeno: fase 3 (n=619) sem efeito; pioglitazona e insulina intranasal: fase 3 ou fase 2/3 sem efeito |
| Terapia hormonal pós-menopausa (iniciada após os 65 anos) | WHIMS: o risco de demência dobrou |
| Derivado do azul de metileno HMTM | A análise primária da fase 3 não atingiu a meta; ainda não foi aprovado no Reino Unido |
| Ginkgo (usado para prevenção) | Dois grandes ensaios (5.923 pessoas no total) sem efeito |
| Estimulação sonora e luminosa a 40 Hz | O ensaio pivotal (n=673, novembro de 2026) não atingiu o desfecho primário |
| Inibidores da BACE1 (classe de medicamentos que reduzem a produção de amiloide) | Vários medicamentos pioraram a cognição |
| Inibidores da OGA (dirigidos à proteína tau) | O ceperognastat, o único a concluir um ensaio de fase 2, não desacelerou a doença; o grupo de dose alta piorou mais rápido, e o de dose baixa não teve benefício |

#### 4b Sem evidência controlada que os sustente, ou que já não podem ser comprados

Estes não foram descartados por ensaios; o que ocorre é que a evidência é insuficiente ou eles não podem ser comprados. Isso não significa que funcionem, nem que não funcionem.

| Intervenção | Situação atual |
|---|---|
| Sildenafila, tadalafila | Não há ensaio randomizado de eficácia na DA; todos os desenhos observacionais e genéticos capazes de controlar fatores de confusão mostraram ausência de efeito; o único ECR de curta duração que avaliou a cognição (tadalafila, 76 pessoas com doença de pequenos vasos cerebrais) não mostrou diferença |
| Bumetanida | Não há resultados de ensaio randomizado na DA (um ensaio com 40 pessoas não foi publicado); a única análise longitudinal (coorte de beneficiários do seguro médico, 830.000 pessoas) não mostrou efeito |
| Rapamicina (sirolimo) | Sem dados de eficácia controlados; em dois estudos sem grupo controle, os marcadores de lesão neuronal, pelo contrário, subiram; o ensaio randomizado REACH (40 pessoas) não foi publicado |
| Nicotinamida | Apenas um ensaio com 47 pessoas: o desfecho primário baseado em biomarcador não foi atingido, e o CDR-SB foi nominalmente favorável (p=0,03, sem correção); a evidência é insuficiente, e a hipótese não foi descartada |
| Oligomanato de sódio (GV-971) | O único ensaio de fase 3 foi positivo, mas não foi replicado; a produção foi interrompida depois que o certificado de registro venceu, e ele não pode ser comprado; um ensaio confirmatório não terá resultados antes de 2029 |
| Anastomose linfovenosa cervical profunda | Sem evidência controlada; suspensa pela Comissão Nacional de Saúde da China em julho de 2025 |
| Medicamentos tradicionais chineses patenteados (preparações industrializadas da medicina tradicional chinesa: grânulos Tianzhi, grânulos Wujia Yizhi, cápsulas Shenwu, Sailuotong) | Ainda não há evidência controlada por placebo na DA: o melhor ensaio dos grânulos Tianzhi foi em demência vascular, o ensaio das cápsulas Shenwu não teve grupo placebo, e os ensaios de fase 3 dos grânulos Wujia Yizhi e do Sailuotong ainda não têm resultados; a segurança do uso combinado em longo prazo não foi estudada |
| Hidrolisado de proteínas cerebrais (Cerebrolysin, infusão intravenosa) | Análise conjunta de 6 ensaios controlados por placebo: a cognição melhorou em 4 semanas, mas não de forma significativa em 6 meses; os ensaios são antigos e muitos foram financiados pelo fabricante |
| Piracetam | Cochrane: a impressão global melhorou, mas não houve benefício nos testes cognitivos específicos; a evidência não o sustenta |
| Nimodipino | Cochrane (12 semanas): os testes cognitivos melhoraram, mas a funcionalidade no dia a dia não; o benefício de curto prazo não basta para sustentar o uso prolongado |

---

## 3. Os principais candidatos em detalhe

### 3.1 Controle da hipertensão arterial (prevenção, não tratamento)

- **Evidência**: no ensaio CRHCP, médicos de aldeia trataram as pessoas em etapas, com anti-hipertensivos comuns, em 326 aldeias, com 33.995 pessoas, por 4 anos; a pressão arterial teve redução líquida de 22/9 mmHg e o RR para demência por todas as causas foi de 0,85 (0,76–0,95), mas o benefício já havia quase desaparecido nas pessoas com 75 anos ou mais (RR 0,95, segundo um relato da mídia). O resultado do seguimento de 7 anos (RR 0,85) existe, por ora, apenas como relato de congresso da Sociedade Europeia de Cardiologia, de 2026. SPRINT-MIND (n=9.361): demência HR 0,83 (sem significância), CCL HR 0,81 (significativo). Dados individuais reunidos de 5 ensaios controlados por placebo: OR 0,87 (0,75–0,99); uma meta-análise de 12 ensaios deu OR 0,93 (0,88–0,98), cerca de 7% a menos.
- **Evidência em contrário**: em 2026, o BPROAD (pessoas com diabetes, reduzindo a pressão a 120 contra 140) mostrou HR 0,96 para demência ou CCL, sem efeito. A maior parte da evidência genética não apoia uma relação causal entre a pressão arterial e a própria DA, mas ela não é consistente (um estudo sugeriu o oposto, OR 0,96). A conclusão confiável é “tratar a hipertensão não controlada”, e não “quanto mais baixa a pressão, melhor”.
- **Para quem já tem CCL ou DA**: nenhum ensaio randomizado mostrou que reduzir a pressão desacelera a doença, mas suspender os medicamentos também não traz benefício: no ensaio DANTON, entre residentes de casas de repouso com demência moderada a grave, os eventos adversos graves após a suspensão foram de 36% contra 24% (a diferença não foi significativa, e o ensaio foi interrompido antecipadamente). Os anti-hipertensivos também são usados para prevenir AVC e doenças do coração; não os interrompa nem reduza a dose por conta própria.
- **Segurança**: em pessoas com 75 anos ou mais, o grupo de tratamento intensivo da pressão arterial teve hipotensão em 2,4% contra 1,4% e lesão renal aguda em 5,5% contra 4,0%. Idosos frágeis, residentes de casas de repouso ou com 80 anos ou mais não devem ter a pressão sistólica reduzida a menos de cerca de 130; nessas pessoas, fraturas (HR 2,42, e 3,28 naquelas com demência), quedas e síncopes aumentam depois que se acrescenta um novo anti-hipertensivo. A meta específica deve ser definida pelo médico.
- **Escolha do medicamento**: os dados genéticos sugerem que os IECA (inibidores da enzima conversora de angiotensina, a classe dos “prils”) podem não ser tão bons quanto as sartanas (BRA) ou os bloqueadores dos canais de cálcio, mas isso é apenas uma hipótese (no ONTARGET, o único grande ensaio de comparação direta, a diferença não foi significativa); há razões claras para usar IECA na insuficiência cardíaca, após infarto do miocárdio ou na doença renal com proteína na urina, portanto não os recuse nem troque de medicamento por conta própria por causa disso.

### 3.2 Vacina contra herpes-zóster

- **Evidência**: no País de Gales, a elegibilidade para a vacinação foi definida pela data de nascimento, o que criou um controle natural; entre 280.000 pessoas, em 7 anos, as vacinadas tiveram 3,5 pontos percentuais a menos de diagnósticos de demência (cerca de 20% em termos relativos). A Austrália e Ontário têm análises semelhantes. Observação: esse estudo usou a antiga vacina de vírus vivo atenuado Zostavax (já não vendida na maioria dos países), e não a Shingrix nem a vacina chinesa Ganwei.
- **Dois reveses em 2026**: primeiro, uma equipe independente apontou que os dados da Austrália e do Canadá implicam uma redução de risco de 84%–177% entre os vacinados, dos quais dois valores passam de 100%, o que é matematicamente impossível, e outro também é grande demais para ser plausível, de modo que só a estimativa do País de Gales é razoável; segundo, uma análise da Inglaterra (preprint), com participação dos autores originais, mostrou que o herpes-zóster diminuiu, mas a demência não mudou (−0,06 ponto percentual).
- **Vacina recombinante (Shingrix)**: apenas evidência observacional; quando comparada com quem recebeu outras vacinas (comparador ativo), a associação diminui para 0,73–0,86 (1 significa nenhuma diferença), e a maioria dos estudos teve participação do fabricante.
- **Dois ensaios randomizados estão em andamento, e ambos testam a Shingrix**: o DAN-ZOSTER, na Dinamarca (168.460 pessoas, sem cegamento, resultados em 2029), e o ensaio da GlaxoSmithKline na Finlândia (35.000 pessoas, controlado por placebo e com cegamento, resultados em 2030); o segundo é mais confiável.
- **Preços na China**: a vacina chinesa de vírus vivo atenuado “Ganwei” foi lançada por cerca de 1.369 yuans, e a província de Jiangxi reduziu o preço para 464 yuans em dezembro de 2025; a Shingrix custa cerca de 3.260 yuans pelas duas doses. A vacina viva chinesa não tem dados sobre demência; sua eficácia geral é de 57,6%, e o subgrupo com 70 anos ou mais era pequeno (18,6%, intervalo de −80,4% a 64,0%), de modo que não pode provar nem que funciona nem que não funciona. As vacinas vivas são contraindicadas em pessoas com imunidade comprometida, e deve-se escolher a vacina recombinante.
- **Julgamento**: vacinar-se para prevenir o herpes-zóster é razoável; o benefício para o cérebro não pode ser tratado como comprovado.

### 3.3 Metformina

- **Evidência**: ensaio piloto com 80 pessoas com CCL sem diabetes, no qual um dos dois indicadores primários foi positivo após ajuste. Um preprint do DPPOS de agosto de 2026 (1.483 pessoas acompanhadas após 22–24 anos) relatou demência OR 0,40 (0,17–0,97), mas com pouquíssimos casos (cerca de 33 no total dos três grupos, no subgrupo com dados de p-tau217), a cognição global não diferiu, e uma análise da mesma coorte em 2017 foi negativa.
- **Evidência em contrário**: dois estudos de randomização mendeliana chegaram a conclusões opostas (um sugeriu risco menor, o outro um risco 26% maior); duas coortes mostraram risco maior de DA em quem usava o medicamento; o uso prolongado leva à deficiência de vitamina B12 (cerca de 19% tinham B12 baixa após 5 anos, contra 9,5% no grupo placebo), e a própria deficiência de B12 prejudica a cognição.
- **Marco importante**: o ensaio MAP (n=326, 18 meses) concluiu o seguimento principal em abril de 2026 e ainda não foi publicado.
- **Segurança**: é contraindicada quando a função renal (TFGe) está abaixo de 30; não se recomenda iniciá-la com TFGe entre 30 e 45. As reações gastrointestinais são comuns, e no ensaio piloto apenas 10% das pessoas toleraram 2.000 mg/dia. Idosos sem diabetes não devem tomá-la por conta própria.

### 3.4 Lítio

- **Evidência**: há apenas um ECR positivo (São Paulo, 61 pessoas, litemia de 0,25–0,5 mmol/L, 2 anos, benefício no CDR-SB). Os “dois ensaios positivos” frequentemente citados são, na verdade, o relatório intermediário e o relatório final do mesmo ensaio.
- **A replicação independente não confirmou**: o LATTICE (JAMA Neurology, 2026, 80 pessoas, 2 anos) não atingiu nenhum dos seis desfechos primários. Mas a litemia alcançada foi de apenas 0,17, muito abaixo da meta; acima de 300 mg/dia os idosos não toleravam, e, mesmo no nível de 0,17, houve mais diarreia (29% contra 15%) e tremor (24% contra 15%). Portanto, não se pode provar que o lítio não funciona nem que uma dose maior funcionaria; só se pode dizer que “os resultados são divergentes e não foram replicados”.
- **Orotato de lítio**: um artigo da Nature de 2025 mostrou, em camundongos, que ele é superior ao carbonato de lítio, e, nos 16 meses desde então, não houve replicação independente; um comentário de 2026 em The British Journal of Psychiatry (sem novos experimentos) argumentou que ele se dissocia em íons de lítio no estômago e não difere do carbonato de lítio. Dos três ensaios em humanos registrados, dois (LiDS e LiO-AD) são estudos de segurança de curta duração, e o LIORA (NCT07947953, 200 pessoas, 18 meses) nominalmente testa a eficácia, mas é conduzido por uma clínica privada e tem desenho frágil. A exposição ao lítio com a dose de 5 mg vendida no mercado é cerca de um sétimo da do LATTICE, e o próprio LATTICE não detectou efeito.
- **Segurança (este é o ponto central)**: o carbonato de lítio é um medicamento de prescrição com faixa de segurança estreita. Em idosos, o uso prolongado exige monitoramento da função renal, da tireoide, da litemia, do eletrocardiograma, da glicemia e do peso: no seguimento de 4 anos do ensaio de São Paulo, o grupo do lítio teve mais casos de elevação do hormônio estimulante da tireoide (TSH), ganho de peso, diabetes de início recente e arritmia. Dentro de um mês após a adição de um novo IECA, o risco de internação por intoxicação por lítio sobe para 7,6 vezes, e para 5,5 vezes com a adição de um diurético de alça; os diuréticos tiazídicos (como a hidroclorotiazida) e os AINEs (analgésicos) podem elevar a litemia em 25–40%, e esses são justamente os medicamentos mais usados por idosos.

### 3.5 Benfotiamina, butilftalida, mirodenafila

- **Benfotiamina** (precursor lipossolúvel da vitamina B1): no piloto com 70 pessoas, o desfecho primário ADAS-Cog piorou 43% menos, mas sem significância (p=0,125), e o CDR piorou menos (p=0,034). Em 34 pessoas que a tomaram por 12 meses, não se viu nenhum problema de segurança evidente, mas a amostra é pequena demais, a segurança do uso prolongado em doses altas por idosos é desconhecida, e atualmente não se recomenda comprá-la por conta própria. O BenfoTeam (n=406, 72 semanas) concluiu a inclusão de participantes, com resultados previstos para depois de dezembro de 2027; o preço no varejo nos EUA é de cerca de US$ 21–42 por mês, e o preço e a situação de aprovação na China não foram encontrados.
- **Butilftalida (NBP)**: ensaio EBMCI (China, 270 casos de CCL devido à DA, 200 mg três vezes ao dia, 12 meses): ADAS-cog12 −1,30 contra +0,73, uma diferença de 2,04 pontos (P=0,0001). Pontos fracos: desde 2024 há apenas um resumo de congresso, e os demais desfechos secundários não foram divulgados; há relatos de alteração da função hepática e de náusea; não há ECR na fase de demência da DA. Já é comercializada na China (indicação para AVC); o custo mensal não foi verificado e é estimado em algumas centenas de yuans.
- **Mirodenafila (AR1001)**: no ensaio de fase 3 POLARIS-AD (n=1.535, 52 semanas, divulgado em novembro de 2026), a população total teve CDR-SB −0,11 (P=0,40), sem atingir a meta; na população que não tomava ao mesmo tempo donepezila ou memantina (n=604), foi −0,44 (P=0,027). A empresa afirma que o limiar de significância pré-especificado era de 0,03 (0,02 para a população total) e que, por esse critério, a meta foi atingida, mas não foi possível verificar quando essa população foi designada desfecho primário, e o registro do ensaio também define “monoterapia” de forma diferente da empresa. Pontos fracos: apenas um comunicado à imprensa, sem intervalos de confiança; um ensaio de fase 2 fracassou; as evidências genéticas e de coortes sobre medicamentos semelhantes não a apoiam. É um medicamento para disfunção erétil comercializado na Coreia do Sul desde 2007; os direitos de desenvolvimento para uso na DA pertencem à AriBio e à Fosun (a Fosun detém os direitos para a China continental, Hong Kong, Macau e a ASEAN), e não foi possível verificar se a patente expirou.

### 3.6 Pontos principais sobre os demais candidatos

- **Benzoato de sódio**: conservante alimentar que também é inibidor da D-aminoácido oxidase. A análise conjunta de três ECR pequenos foi positiva, mas o efeito veio principalmente de um deles, e todos vieram da mesma equipe; o benefício no CCL só foi observado em 84 mulheres, e em 49 homens não houve efeito. Os ensaios duraram no máximo 24 semanas; não há dados sobre a segurança do uso prolongado de 750–1.000 mg/dia em pessoas com 65 anos ou mais, e a carga de sódio em pessoas com insuficiência cardíaca ou renal também não foi avaliada.
- **Vitaminas do complexo B**: só há evidência de desaceleração da atrofia cerebral no CCL com homocisteína elevada; uma análise conjunta de ensaios com 22.000 pessoas não mostrou efeito na cognição. A dose de vitamina B6 do VITACOG (20 mg) excede o limite máximo para adultos definido na Europa em 2023 (12 mg; o excesso prolongado pode causar neuropatia periférica); em dois ensaios randomizados noruegueses (6.837 pessoas), o ácido fólico mais B12 elevou a incidência de câncer em 21% e as mortes por câncer em 38%.
- **Vitamina E**: o benefício funcional do TEAM-AD (diferença de 3,15 pontos no ADCS-ADL) não foi replicado por ninguém em 12 anos. Uma meta-análise de ensaios com vitamina E mostrou aumento de AVC hemorrágico (RR 1,22, 1,00–1,48; não especificamente para 2.000 UI); 400 UI já foram associadas a mais câncer de próstata, 2.000 UI é 5 vezes essa dose, e o risco a longo prazo não foi quantificado. Quem usa anticoagulantes ou antiagregantes plaquetários, em particular, não deve tomá-la por conta própria.

---

## 4. Como “criar” um medicamento de baixo custo

### 4.1 A aritmética

Tomando como referência o grupo placebo do ensaio de fase 3 do lecanemabe (piora de 1,66 ponto em 18 meses, desvio-padrão de cerca de 2,38), com α=0,05 bilateral (admitindo 5% de falsos positivos):

| Efeito que se quer detectar | Pessoas por grupo (poder de 80%) | Considerando 20% de abandono |
|---|---|---|
| Desaceleração de 40% | 202 | 253 |
| Desaceleração de 25% | 517 | 646 |
| Desaceleração de 20% | 808 | cerca de 1.010 |

O efeito de um medicamento antigo de baixo custo provavelmente é menor do que o dos anticorpos; se for de apenas 10–15%, cada grupo precisaria de alguns milhares de pessoas.

### 4.2 Três alavancas para economizar

1. **Usar exame de sangue em vez de PET para triar os participantes.** Cada PET para amiloide custa US$ 4.000–8.000, e a triagem responde por 50–70% do custo por participante (ambos os números vêm de um white paper de 2020). Os EUA já têm quatro testes de tau no plasma aprovados. Um resumo de congresso (ALTITUDE-AD) afirma que uma pré-triagem com p-tau217 poderia reduzir o orçamento de triagem de cerca de US$ 25 milhões para cerca de US$ 15 milhões, mas o texto original não pôde ser lido e não há uma segunda fonte, de modo que a informação não foi verificada. A função renal ruim eleva falsamente os valores em 31–55%.
2. **Vários medicamentos compartilham um mesmo grupo placebo.** Se 4 medicamentos compartilham o controle, o número total de pessoas é cerca de 38% menor do que em 4 ensaios separados (5 grupos contra 8); se for feita uma correção para comparações múltiplas, o número por grupo precisa aumentar, e a economia cai para cerca de 10%.
3. **Desenho pragmático.** O orçamento do ensaio norte-americano PREVENTABLE (20.000 pessoas) é de cerca de US$ 4.500 por participante previsto, apoiando-se no envio dos medicamentos pelo correio e no seguimento por telefone, de modo que não pode ser aplicado diretamente ao esboço de 4.6.

Nenhum órgão regulador aceita o p-tau217 plasmático como desfecho substituto (uma medida laboratorial que substitui um desfecho clínico); a semaglutida é justamente um caso em que os biomarcadores melhoraram, mas não houve benefício clínico. Por isso, o exame de sangue serve apenas para selecionar pessoas e para avaliações intermediárias, e a decisão final continua dependendo das escalas clínicas.

### 4.3 Plataformas existentes

- **AD-SMART (University College London, NCT07724132)**: o recrutamento começou em julho de 2026; 1.200 pessoas; comparação de três grupos (placebo, atomoxetina — um medicamento antigo para o transtorno de déficit de atenção e hiperatividade, TDAH — e metformina); 18 meses; resultados previstos para 2030–31. Para entrar, é preciso ter p-tau217 plasmático positivo ou intermediário, ou PET para amiloide ou líquido cefalorraquidiano positivo. Os medicamentos candidatos foram escolhidos por 9 especialistas, cada um votando nos seus três primeiros (máximo de 27 pontos): atomoxetina 15, metformina 14, levetiracetam e mononitrato de isossorbida 7 cada; isso é uma votação, não evidência de eficácia, e não tem relação com as pontuações deste relatório; a atomoxetina tem apenas 3 neste relatório porque o único ensaio encontrado que avaliou um desfecho clínico (92 pessoas, 2009) não mostrou efeito. Não há canal público para indicar medicamentos; só é possível contatar diretamente a equipe do ensaio. **Dentro do alcance desta busca (principalmente o ClinicalTrials.gov), esta é a única plataforma de fase 3 em DA encontrada que está em funcionamento e se dedica especificamente a testar medicamentos antigos de baixo custo.**
- **Plataforma ARPA-H dos EUA** (a ARPA-H é a agência norte-americana de projetos de pesquisa avançada em saúde): anunciada em outubro de 2026, com até US$ 41 milhões em quatro anos, voltada a pessoas cognitivamente normais ou com leve comprometimento que já apresentam alterações iniciais de biomarcadores (com ênfase na prevenção), para triar medicamentos antigos, produtos naturais ou combinações escolhidas por IA, com o p-tau217 como principal indicador de acompanhamento. Há apenas um comunicado à imprensa da agência e ainda não há informações de registro.
- Não foi encontrada nenhuma plataforma equivalente na China (o Registro Chinês de Ensaios Clínicos, ChiCTR, não foi pesquisado de forma sistemática).

### 4.4 Como fazer na China

- **Regulamentação**: as “Medidas para a Administração da Pesquisa Clínica Iniciada pelo Investigador Realizada por Instituições Médicas e de Saúde” (Guo Wei Ke Jiao Fa [2024] nº 32, 国卫科教发〔2024〕32号, documento da Comissão Nacional de Saúde da China; em vigor desde 1º de outubro de 2024). Os estudos intervencionistas devem ser liderados por um hospital terciário; o uso off-label (fora da bula) de um medicamento deve ser liderado por um hospital terciário de grau A (sanjia) e atender a condições como “doença grave, falta de tratamento eficaz ou acessível, evidência preliminar e fundamento de segurança para a dose”. Entre elas, a “falta de tratamento eficaz ou acessível” pode ser contestada (já há anticorpos e medicamentos sintomáticos aprovados) e precisa ser defendida com base em “baixa acessibilidade e pequeno benefício”; a evidência preliminar e o fundamento de segurança da dose para o lítio são bastante frágeis; e a situação de aprovação e a dose da bula da benfotiamina na China não foram verificadas. O estudo também deve passar por uma revisão científica que inclua especialistas externos e ser registrado na plataforma nacional; não se pode cobrar dos participantes; é preciso contratar seguro para os participantes e criar um mecanismo de compensação por danos (artigo 37). Estudos desse tipo não podem ser usados para o registro de medicamentos, e mesmo um resultado positivo não pode alterar diretamente a bula.
- **Financiamento**: não foi possível verificar os temas e os valores específicos das diretrizes de 2026 da Fundação Nacional de Ciências Naturais da China; as diretrizes de 2026 do fundo conjunto do município de Pequim têm apenas um tema prioritário em DA (diagnóstico não invasivo combinado com medicina das minorias étnicas, 1.000.000–3.000.000 yuans), que não se adequa a ensaios com medicamentos antigos. Os fundos filantrópicos geralmente só cobrem estudos de porte de fase 2 (a Alzheimer's Drug Discovery Foundation, ADDF, dos EUA, concede até US$ 5 milhões), e a fase 3 exige financiamento governamental.
- **Proteção de dados**: a norma sobre a proteção de dados de ensaios de medicamentos, em vigor desde maio de 2026, concede 4 anos de proteção a novos medicamentos aprimorados, mas protege apenas os dados novos que demonstrem “vantagem clínica evidente” e não impede que outros medicamentos genéricos sejam usados off-label.

### 4.5 A última milha: quem altera a bula

Nenhum fabricante está disposto a pagar para solicitar uma nova indicação de um medicamento antigo. O programa britânico de reposicionamento de medicamentos é o precedente mais claro que se encontrou, mas, desde que foi criado, em 2021, só foi possível confirmar uma aprovação (o anastrozol, em 2023, para a prevenção do câncer de mama), e isso veio depois de evidência de fase 3; em maio de 2026, a Food and Drug Administration (FDA) dos Estados Unidos abriu consulta sobre o reposicionamento de medicamentos antigos, ainda sem desdobramentos; e, dos 9 projetos de um piloto europeu, só 1 resultou em aprovação.

### 4.6 Um esboço concreto de ensaio

Se o objetivo é testar medicamentos de baixo custo na China, um desenho viável é o seguinte (um esboço que precisaria ser finalizado por médicos, estatísticos, um comitê independente de monitoramento de segurança dos dados e um comitê de ética):

- **População**: de 55 a 85 anos, com CCL ou demência leve por DA, p-tau217 plasmático positivo, TFGe >45 (mais rigoroso para o braço do lítio, por exemplo TFGe ≥60). **Excluir**: pessoas que usam IECA, diuréticos de alça, diuréticos tiazídicos ou AINEs de forma prolongada (não há dados sobre as sartanas, que devem ser avaliadas com rigor); pessoas que usaram anticorpos nas últimas 26 semanas (a abordagem do AD-SMART).
- **Braços de tratamento** (compartilhando um único grupo placebo; todos recebem o medicamento do ensaio ou placebo além do tratamento habitual, a donepezila e a memantina continuam sendo usadas normalmente e os participantes são estratificados de acordo com isso; no consentimento livre e esclarecido, explica-se a opção dos anticorpos já aprovados, e não se exige que ninguém abandone ou interrompa um tratamento existente para participar do ensaio):
  1. Carbonato de lítio em baixa dose, titulado lentamente conforme a tolerância (começando com uma dose pequena e aumentando-a por etapas), com litemia-alvo de 0,25–0,5 mmol/L (a média no ensaio de São Paulo foi de cerca de 0,39), com dose máxima e regras de redução e suspensão da dose. A lição do LATTICE: não atingir a concentração-alvo equivale a não ter testado o medicamento, e os idosos muitas vezes não toleram mais de 300 mg/dia; por isso, deve-se primeiro fazer um período preliminar (run-in) de viabilidade de 3–6 meses e só ampliar a inclusão depois de confirmar que a maioria das pessoas consegue atingir a meta com segurança.
  2. Comprimidos de metformina de liberação prolongada (manter ou não este braço depende do resultado do MAP).
  3. Benfotiamina 600 mg/dia (a situação de aprovação na China e a dose da bula precisam ser confirmadas antes).
  4. Butilftalida (já há um sinal do EBMCI, e é necessária uma replicação independente).
- **Desfecho primário**: CDR-SB aos 18 meses. Desfechos secundários: ADAS-Cog13, funcionalidade no dia a dia, p-tau217 plasmático, ressonância magnética.
- **Análise intermediária e monitoramento**: um comitê independente de monitoramento de segurança dos dados revisa periodicamente a segurança de cada braço, com critérios pré-definidos para interromper um braço antecipadamente por motivos de segurança e, aos 12 meses, elimina o braço de tratamento que não mostrar atividade; a capacidade de dar consentimento livre e esclarecido é avaliada na inclusão, e o termo é assinado em conjunto pelo participante e pelo cuidador. No braço do lítio, a função renal, a tireoide, a litemia, o eletrocardiograma, a glicemia e o peso são verificados periodicamente; se um IECA, um diurético tiazídico ou um diurético de alça for acrescentado durante o ensaio, ou se ocorrer diarreia ou desidratação, a litemia é imediatamente reavaliada e a dose é reduzida ou suspensa; no braço da metformina, verificam-se a B12 e a função renal; no braço da butilftalida, a função hepática.
- **Tamanho**: para detectar uma desaceleração de 25%, são necessárias cerca de 650 pessoas por braço, cerca de 3.250 nos cinco braços; para 40%, cerca de 250 por braço, cerca de 1.250 no total. Esses números não incluem correção para comparações múltiplas nem consideram a distribuição desigual de pessoas entre os braços; com uma correção de Bonferroni para 4 comparações (que torna o limiar de significância mais rigoroso conforme o número de comparações), passam a ser, respectivamente, cerca de 920 por braço (cerca de 4.600 no total) e cerca de 360 por braço (cerca de 1.800 no total). Um efeito de 40% é maior do que o de qualquer medicamento aprovado (o lecanemabe tem 27%) e é uma hipótese otimista; se o efeito real for de apenas 10–15%, nenhum dos dois tamanhos conseguiria detectá-lo, e o desenho de 1.250 pessoas só serve como primeira etapa, com regras de ampliação.
- **Custo**: o custo dos medicamentos é desprezível, mas não há uma referência de custos confiável para o ensaio como um todo, e não se encontraram custos públicos de ensaios iniciados pelo investigador na China. Os cerca de US$ 4.500 por pessoa do PREVENTABLE dependem de medicamentos enviados pelo correio e de seguimento por telefone, sem triagem por exame de sangue, ressonância magnética, escalas aplicadas em entrevista presencial nem monitoramento da litemia; este esboço exige tudo isso, de modo que o custo real pode ser várias vezes maior ou até uma ordem de grandeza mais alto, e os valores de US$ 5,6 milhões (1.250 pessoas) e US$ 14,6 milhões (3.250 pessoas) calculados com base nele são apenas limites inferiores.

### 4.7 Cronograma dos resultados esperados nos próximos anos

Os marcos mais próximos: o resultado do ensaio MAP da metformina (pode ser divulgado a qualquer momento); o PREVENTABLE (estatinas em pessoas com 75 anos ou mais, 20.000 pessoas, depois do fim de 2026), uma verificação independente do resultado negativo do STAREE; o estudo de doses do orotato de lítio (Massachusetts General Hospital, meados de 2027, que responderá apenas à questão da segurança); o BenfoTeam da benfotiamina (depois de dezembro de 2027), o próximo resultado de candidato de baixo custo com data definida; os ensaios de vacina contra herpes-zóster da Dinamarca e da GlaxoSmithKline na Finlândia (2029 e 2030); o ensaio confirmatório do GV-971 (não antes de 2029); e o AD-SMART (2030–31).

---

## 5. Projetar novas moléculas do zero: uma verificação da realidade

**Conclusão: para indivíduos ou pequenas equipes sem laboratório, esse caminho não leva a um medicamento.** O custo de produção nunca foi o gargalo: uma molécula pequena genérica custa apenas alguns fen (centésimos de yuan) por comprimido; o gargalo é o desenvolvimento e os ensaios.

- Custos do setor para o desenvolvimento de medicamentos para a DA: cerca de US$ 79 milhões na fase 1, US$ 141 milhões na fase 2 e US$ 462 milhões na fase 3; contando os fracassos, cerca de US$ 5,7 bilhões e 13 anos ou mais para cada medicamento aprovado. A taxa de fracasso dos 413 ensaios de DA realizados em 2002–2012 foi de 99,6%.
- Não há, por ora, dados que sustentem a ideia de que “a IA torna o desenvolvimento de medicamentos mais barato”: nas empresas que priorizam a IA, a mediana entre a fundação e a entrada na fase 1 é de 6,5 anos e US$ 187 milhões captados; a taxa de sucesso da fase 2 é de 19,5%, e até hoje nenhum medicamento foi aprovado.
- Os alvos com a evidência genética mais forte já estão ocupados por grandes empresas ou ainda não dispõem de ferramentas farmacológicas utilizáveis. A tabela abaixo é escrita para leitores que conhecem química medicinal, e os demais podem pulá-la; em uma frase: o ponto mais fácil de começar para uma equipe externa é o INPP5D (há estruturas de fragmentos e métodos de ensaio públicos). As pontuações não têm relação com as da seção 2.

| Alvo | Suporte genético | Situação atual | Viabilidade para equipes externas (1–10) |
|---|---|---|---|
| INPP5D / SHIP1 | Moderado | Cerca de 100 estruturas cristalinas de fragmentos públicas e métodos de ensaio abertos; sem candidato clínico; ainda se discute se é preciso inibir ou ativar | 6 |
| PLCG2 (imitando a variante protetora) | Forte, e com direção clara | A plataforma de triagem é pública; sem composto líder | 5 |
| APOE4, TREM2, SORL1 / retromer, moduladores da γ-secretase | Forte (APOE4 o mais forte) | O APOE4 só tem compostos-ferramenta, e tudo o que está em desenvolvimento clínico são produtos biológicos; o único agonista oral do TREM2 pertence à Sanofi (fase 2 em andamento; a via dos anticorpos fracassou); o SORL1 tem apenas um composto antigo e fraco; entre os moduladores da γ-secretase, a Roche lidera e já chegou à fase 3 em terapia combinada | 4 |
| BACE1 (produção de amiloide), OGA (modificação da proteína tau) | A BACE1 tem suporte genético (APP A673T); a OGA, apenas indireto | Toda a classe dos inibidores da BACE1 piorou a cognição; no grupo de 3 mg do inibidor da OGA ceperognastat, a progressão foi 32% mais rápida | 2–3 |
| BIN1, PICALM, MS4A | Forte | BIN1 e PICALM têm estruturas de domínios, mas nenhum bolsão passível de ser alvo de fármacos, e o MS4A nem sequer tem estrutura; nenhum dos três tem método de ensaio para triagem nem compostos-ferramenta | 1–2 |

**Coisas realmente úteis que podem ser feitas sem laboratório:**

1. Fazer uma triagem virtual em escala ultragrande contra o INPP5D (estruturas públicas de fragmentos PDB 5RW2–5RYL mais o banco de dados gratuito Enamine REAL, com 16,1 bilhões de compostos) e entregar de 50 a 200 candidatos disponíveis para compra a um laboratório acadêmico que já tenha um sistema de ensaio (como o centro TREAT-AD). O custo é o poder de computação mais a compra dos compostos, cerca de US$ 10.000 a algumas dezenas de milhares de dólares, com os custos dos ensaios à parte.
2. Reanalisar sistematicamente dados públicos (como o AD Knowledge Portal) para responder à pergunta “afinal, o INPP5D deve ser inibido ou ativado?”. Uma resposta clara pode mudar a direção em que outros investem seus experimentos.
3. Montar um dossiê aberto de alvos da DA: alinhar os mais de 950 alvos indicados no Agora com compostos, estruturas e resultados de ensaios já existentes e assinalar as lacunas.
4. Financiar em vez de fundar uma empresa: dedicar dinheiro ou análises a projetos abertos de laboratórios já existentes.

---

## 6. Próximos passos: três caminhos

**A. Se for para um familiar ou para você mesmo** (nenhum dos passos abaixo exige comprar qualquer “medicamento para proteger o cérebro”)

1. **Leve a pessoa a uma consulta ambulatorial** (neurologia ou ambulatório de memória): confirme com o médico se a pressão arterial está na meta (a meta deve ser flexibilizada em pessoas frágeis ou com 80 anos ou mais; não aumente nem reduza medicamentos por conta própria), se a donepezila ou a memantina são adequadas, se uma pessoa em fase inicial é candidata a um anticorpo, se a visão e a audição precisam de correção e se há apneia do sono.
2. **Peça ao médico ou ao farmacêutico que revise todos os medicamentos e suplementos em uso**: se os anticolinérgicos e os soníferos benzodiazepínicos podem ser reduzidos ou suspensos (a evidência é fraca; isso deve ser feito sob orientação, e não se deve interromper por conta própria). Quem já tem o diagnóstico confirmado pode perguntar sobre atividades de estimulação cognitiva (uma análise conjunta de 37 ensaios encontrou pontuações em testes cognitivos cerca de 2 pontos maiores; o efeito é pequeno).
3. **Não tome por conta própria nenhum dos candidatos do Nível 3**, sobretudo o lítio (medicamento de prescrição, com faixa de segurança estreita e interação com anti-hipertensivos de uso comum); o mesmo vale para o que se compra facilmente, como a vitamina E e as vitaminas do complexo B.
4. **O Nível 4 apenas indica que essas coisas não valem a compra para proteger o cérebro.** Quem toma algum desses medicamentos por prescrição médica para outra doença (como estatinas, aspirina ou hipoglicemiantes), ou toma donepezila, memantina ou anti-hipertensivos, não deve interromper o uso por conta própria; consulte primeiro o médico.
5. **Quando alguém recomendar medicamentos tradicionais chineses patenteados, hidrolisado de proteínas cerebrais, piracetam, nimodipino, ginkgo, huperzina A ou probióticos**, confira antes as tabelas 4a e 4b da seção 2 e a tabela “Opções comuns com pontuação 3” e pergunte ao médico; não combine a huperzina A com a donepezila.
6. **Se quiser participar de um ensaio clínico**: pesquise os ensaios em recrutamento, por cidade e por “doença de Alzheimer”, no Registro Chinês de Ensaios Clínicos (ChiCTR; chictr.org.cn), na plataforma de registro e divulgação de informações de ensaios clínicos de medicamentos da NMPA (chinadrugtrials.org.cn) ou no ClinicalTrials.gov, e peça ao médico assistente que avalie se o ensaio é adequado.

**B. Se você quiser realmente impulsionar um medicamento de baixo custo**: primeiro redija um roteiro de 2–3 páginas (qual medicamento, por quê, a população, os desfechos), marque uma reunião com o pesquisador responsável pelo ambulatório de memória ou pelo departamento de neurologia de um hospital terciário de grau A e peça que ele lidere o estudo; depois, amplie o esboço de 4.6 em um protocolo completo com cálculo do tamanho da amostra e busque primeiro financiamento para um ensaio de fase 2 de pequeno porte (os fundos filantrópicos geralmente cobrem apenas a fase 2, e a fase 3 depende de financiamento governamental, ver 4.4); também é possível escrever diretamente à equipe do University College London responsável pelo AD-SMART com uma proposta.

**C. Se você quiser trabalhar com descoberta computacional de medicamentos**: comece pelo item 1 ou 2 da seção 5 e entregue os resultados ao centro TREAT-AD ou a um laboratório acadêmico que já tenha um sistema de ensaio; o objetivo é uma lista de candidatos ou um artigo de reanálise.

---

## 7. Métodos e limitações

**Como foi feito**

- Duas rodadas de busca: na primeira, 9 agentes ficaram cada um com um ângulo (padrões de referência de eficácia, medicamentos antigos, lítio e nutrientes, vacinas, a situação na China, genética, moléculas pequenas em desenvolvimento, caminho dos ensaios etc.) e pesquisaram em tempo real o PubMed, o ClinicalTrials.gov, o ChEMBL e a web, com cerca de 870 consultas, produzindo 108 perfis de candidatos e 139 avaliações breves. Na segunda rodada, 10 verificadores independentes recuperaram novamente cada fonte por tema e a examinaram item por item em busca de erros, enquanto outros 2 agentes preencheram lacunas e avaliaram a via das novas moléculas, com cerca de 1.200 consultas.
- Resultados da verificação: das 498 afirmações, 388 foram confirmadas, 74 corrigidas, 31 não puderam ser verificadas e 5 foram refutadas. Não se encontraram números de referência inventados. Os erros foram principalmente omissões de evidências contrárias e redação excessivamente otimista, e o relatório adota as versões corrigidas.
- Revisão: quatro agentes revisores (dois verificando fatos, um verificando segurança e ética, um verificando do ponto de vista de um leitor leigo) apresentaram 110 observações no total, e esta versão foi revisada de acordo com elas.

**Limitações**

- Os redatores (agentes de IA) não leram cada artigo na íntegra; a maioria das verificações ficou no nível do resumo, e alguns textos completos estão atrás de acesso pago.
- Muitos resultados de 2026 vêm apenas de comunicados à imprensa ou de relatos de congressos e ainda não passaram por revisão por pares: o ensaio de fase 3 da mirodenafila, o resultado de demência em 7 anos do CRHCP, o emestedastat, o ensaio de 40 Hz, o diranersen e outros.
- Os preços na China vêm, em sua maioria, de compilações de corretoras ou da mídia financeira, e alguns são preços de VBP de vários anos atrás; os preços da butilftalida, do carbonato de lítio, da benfotiamina, das vitaminas do complexo B e da vitamina E não puderam ser verificados com confiabilidade. A afirmação de que “nenhum dos dois anticorpos consta da NRDL de 2026” é inferida de três fontes concordantes; a lista completa não foi lida diretamente.
- O ChiCTR, o CNKI (China National Knowledge Infrastructure, a principal base de dados acadêmica chinesa) e o Wanfang (outra base de dados acadêmica chinesa) não foram pesquisados de forma sistemática, e podem ter ficado de fora ensaios publicados somente em chinês.
- No fim da segunda rodada, a cota de buscas na web se esgotou, de modo que notícias do segundo semestre de 2026 divulgadas apenas em congressos podem ter sido omitidas; as pontuações são julgamentos de conjunto, e pessoas diferentes dariam resultados que diferem em 1–2 pontos.
- Foi feita uma busca por estudos retratados nesta área (Lesné 2006, vários artigos de Masliah, um ensaio chinês de ácido fólico mais DHA, uma meta-análise de probióticos e outros). Uma verificação por amostragem de 40 referências citadas, quanto a avisos de retratação e expressões de preocupação, não encontrou problemas, e outros 8 registros não puderam ser lidos; as demais referências não foram verificadas uma a uma.

---

## 8. Principais referências e números de registro

Os números simples são identificadores do PubMed (PMIDs); os números NCT são números de registro de ensaios clínicos, e os DOIs são identificadores de artigos.

**Padrões de referência**
Lecanemabe CLARITY AD: 36449413 | Donanemabe TRAILBLAZER-ALZ 2: 37459141 | Cochrane, anticorpos antiamiloide (2026): 41985900; artigos de contestação: 42405563, 42625495 | Donepezila, Cochrane: 29923184 | Memantina, Cochrane: 30891742 | Inibidores da colinesterase e síncope: 19433698 | DOMINO-AD: 26515660 | Semaglutida EVOKE: 41865758 | Liraglutida ELAD: 41326666 | Ceperognastat: 42441396

**Pressão arterial**
CRHCP, desfecho de demência: 40258956 | CRHCP, desfecho cardiovascular: 36871573 | SPRINT-MIND: 30688979; seguimento de 7 anos 39819096 | Meta-análise de dados individuais: 36282295 | Meta-análise de 12 ensaios: 32427305 | BPROAD, desfecho cognitivo: 43020520 | SPRINT, 75 anos ou mais: 27195814 | Tratamento anti-hipertensivo e fraturas em casas de repouso: 38648065 | DANTON: 38970547 | ONTARGET, cognição: 20980201 | CALIBREX: 32761160 | CEDAR: 36440097

**Vacinas**
País de Gales: 40175543 | Austrália: 40267506 | Ontário: 41579903 | Crítica de Kivimaki: 42754179 | Preprint da Inglaterra: DOI 10.64898/2026.07.20.26358345 | DAN-ZOSTER: NCT07485283 | Ensaio da GlaxoSmithKline na Finlândia: NCT07502560

**Metformina e medicamentos metabólicos**
ECR piloto: 26890736 | Preprint do DPPOS: 42620159 | MAP: NCT04098666 | AD-SMART: NCT07724132; método de seleção 42186115 | MR: 35902387, 40064559 | STAREE: 42670961

**Lítio**
Ensaio de São Paulo: 21525519, 30947755; seguimento de 4 anos 25093483 | LATTICE: 41770546 | Aron et al., Nature 2025: 40770094; comentário em The British Journal of Psychiatry: 42312809 | Intoxicação por lítio e medicamentos associados em idosos: 15086664 | Estudo do orotato de lítio do Massachusetts General Hospital: NCT07940335; LIORA: NCT07947953

**Outros candidatos**
Piloto da benfotiamina: 33074237; BenfoTeam: NCT06223360 | Butilftalida EBMCI: DOI 10.1002/alz.088925 | Mirodenafila POLARIS-AD: NCT05531526 | Benzoato de sódio: 39450675, 41858175 | VITACOG: 20838622, 21780182; ensaio de Hong Kong: 31787369; ensaio norueguês de ácido fólico mais B12: 19920236 | Vitamina E TEAM-AD: 24381967; meta-análise da vitamina E: 21051774 | ALZ-801: 41015981 | Probióticos: 43003143 | Huperzina A: 24086396 | Ginkgo, Cochrane (2026): 41641880 | Hidrolisado de proteínas cerebrais: 25832905 | Piracetam: 11405971 | Nimodipino: 12137606 | Grânulos Tianzhi: 32054507

**Resultados negativos**
Valaciclovir VALAD: 41405855 | Deferiprona: 39495531 | Nicotina MIND: NCT02720445 | Cromoglicato de sódio mais ibuprofeno: 42920249 | Aparelhos auditivos ACHIEVE: 37478886; CHOICE: 42804222 | Nicotinamida: 39671543

**Intervenções não medicamentosas**
Cirurgia de catarata: 34870676 | U.S. POINTER: 40720610 | FINGER: 25771249 | ACTIVE, 20 anos: 41669119 | Estimulação cognitiva, Cochrane: 39804128 | Comissão da Lancet sobre demência 2024: 39096926

**Custos e caminhos de desenvolvimento**
Custos de desenvolvimento em DA: 34581499 | Taxa de fracasso dos ensaios em DA: 25024750 | Histórico do desenvolvimento de medicamentos em empresas que priorizam a IA: 42874241 | Suporte genético e probabilidade de aprovação: 38632401 | Prevalência de demência na China: 33271079; custos: 29433981 | Medidas de administração da pesquisa clínica iniciada pelo investigador na China: Guo Wei Ke Jiao Fa [2024] nº 32 (国卫科教发〔2024〕32号)
