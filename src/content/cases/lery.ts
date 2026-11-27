import type { CaseEntry } from '.'
import type { CaseImage } from './types'

/*
 * Every number here is backed by the public case-study repository
 * (docs/evaluation.md) and keeps the context it needs. Do not add claims about
 * learning outcomes or reduced anxiety: neither was measured.
 */

const REPO = 'https://github.com/tlsamaral/lery-ai-engineering'
const PATTERNS = `${REPO}/blob/main/docs/patterns.md`
const REFERENCES = `${REPO}/blob/main/docs/references.md`

const slide = (name: string, alt: string, caption?: string): CaseImage => ({
  src: `/cases/lery/${name}.jpg`,
  width: 1600,
  height: 900,
  alt,
  caption,
})

const cover = (lang: 'pt' | 'en', alt: string): CaseImage => ({
  src: `/projects/lery/thumb-${lang}.jpg`,
  width: 1600,
  height: 1200,
  alt,
})

const video = {
  src: '/cases/lery/demo-en.mp4',
  poster: '/cases/lery/demo-poster.jpg',
  width: 1920,
  height: 1080,
}

export const lery: CaseEntry = {
  slug: 'lery',
  year: '2026',
  updated: '2026-11-27',
  copy: {
    pt: {
      title: 'Lery AI',
      metaTitle: 'Lery AI: tutor de inglês por voz num Raspberry Pi',
      description:
        'Case de engenharia do Lery AI: um tutor de inglês por voz, sem tela, num Raspberry Pi. Decisões, erros, avaliação com alunos simulados e limites.',
      kicker: 'Case · TCC de Engenharia de Computação',
      lead: 'Um tutor de inglês por voz, sem tela, que roda num Raspberry Pi. TCC de Engenharia de Computação no UNISAL, nota 10.',
      facts: [
        {
          label: 'Papel',
          value: 'Aparelho, serviços, apps e laboratório de avaliação',
        },
        { label: 'Ano', value: '2026' },
        {
          label: 'Stack',
          value:
            'Python · TypeScript · Fastify · Gemini · PostgreSQL · React Native · React',
        },
      ],
      cover: cover(
        'pt',
        'Capa do Lery: “Fale inglês. Sem tela.”, com o mascote violeta, uma frase em português, a resposta em inglês e o indicador de 91,7% dos turnos sem falha com alunos simulados.',
      ),
      links: [{ href: REPO, label: 'Estudo de caso no GitHub' }],
      sections: [
        {
          id: 'problema',
          title: 'O problema',
          body: [
            'Muita gente estuda inglês há anos e trava na hora de falar. A literatura chama isso de ansiedade de fala em língua estrangeira: o medo do julgamento bloqueia mesmo quem sabe a gramática. E o celular, onde os apps ensinam, também disputa a atenção. A pergunta: e se a prática saísse da tela?',
          ],
          figures: [
            slide(
              '02-problem-pt',
              'Slide “Estudar não basta para falar”: três barreiras, com fontes. O inglês é a língua mais estudada em 154 países (Duolingo, 2025); a ansiedade bloqueia a fala (Horwitz et al., 1986; Krashen, 1982); a presença do celular consome atenção (Ward et al., 2017).',
            ),
          ],
        },
        {
          id: 'demo',
          title: 'Demonstração',
          video: {
            ...video,
            label: 'Demonstração do Lery no aparelho real, 94 segundos',
            caption:
              '94 segundos no aparelho real, com legendas em inglês. O vídeo só é baixado quando você dá play.',
          },
        },
        {
          id: 'aparelho',
          title: 'O aparelho',
          body: [
            'Sem tela e sem teclado: um Raspberry Pi 3 com microfone USB, dois alto-falantes e um anel de 16 LEDs. O anel mostra o estado da conversa: amarelo ouvindo, verde pensando, azul falando. A wake word é reconhecida no próprio aparelho.',
          ],
          figures: [
            slide(
              '03-prototype-pt',
              'Slide do protótipo: vista explodida em renderização 3D com capa perfurada, anel de 16 LEDs, microfone USB, Raspberry Pi 3, placa de som USB e dois alto-falantes; 108 mm de diâmetro e 184 mm de altura.',
              'Renderização 3D do protótipo, não uma fotografia.',
            ),
          ],
        },
        {
          id: 'turno',
          title: 'Um turno por dentro',
          body: [
            'O aparelho reconhece “Hey Lery” localmente e grava a fala. Um serviço em TypeScript transcreve, monta o contexto, pede o rascunho ao tutor e confere o nível em código antes de falar. A nota é calculada depois, para o aluno não esperar. Nenhuma chave de provedor fica no aparelho.',
          ],
          figures: [
            slide(
              '05-talk-pt',
              'Slide “Ouvir, pensar, falar”: wake word no aparelho; gravação que para após 1,4 s de silêncio; transcrição, tutor e verificação de nível no serviço; voz frase por frase. Nenhuma chave de provedor no aparelho.',
            ),
          ],
        },
        {
          id: 'contexto',
          title: 'Context engineering e padrões',
          body: [
            'O difícil não foi chamar o modelo, foi controlar o contexto: decidir o que ele vê, quando vê e como a resposta é conferida. O prompt do tutor é montado em camadas, do que quase nunca muda ao que muda a cada lição. Detalhes do aluno vêm por ferramentas quando preciso, e um cartão escrito ao fim da sessão serve de memória para a próxima.',
            'O Lery não é um agente autônomo: é um fluxo fixo que gera, confere em código e só então fala. Escolhi previsibilidade.',
          ],
          stack: {
            title: 'Contexto em camadas',
            from: 'Mais estável',
            to: 'Mais volátil',
            layers: [
              {
                name: 'Persona',
                changes: 'muda no deploy',
                content: 'Quem é o tutor, e que a resposta será falada.',
              },
              {
                name: 'Estilo do tutor',
                changes: 'por aluno',
                content: 'O tom escolhido.',
              },
              {
                name: 'Retrato do aluno',
                changes: 'por sessão',
                content: 'Erros recorrentes e assuntos em aberto.',
              },
              {
                name: 'Estado da sessão',
                changes: 'por sessão',
                content: 'Regras do nível CEFR e limite da resposta.',
              },
              {
                name: 'Roteiro da lição',
                changes: 'por lição',
                content:
                  'Só na lição guiada; prevalece sobre o comportamento geral.',
              },
            ],
          },
          figures: [
            slide(
              '04-arch-pt',
              'Slide do interior do serviço num turno de aluno A1: contexto montado do estável ao volátil (persona, retrato do aluno, estado, roteiro), rascunho reprovado e reescrito pela verificação de nível em código, fala e resumo da sessão que vira memória da próxima.',
              'Exemplo ilustrativo; as regras e os limites são os do código.',
            ),
          ],
          tables: [
            {
              title: 'Técnicas de contexto',
              columns: ['Técnica', 'No Lery', 'Ressalva'],
              rows: [
                [
                  'Contexto em camadas',
                  'A pilha acima',
                  'O ganho com cache de prompt não foi medido',
                ],
                [
                  'Recuperação sob demanda',
                  'Ferramentas para erros recentes, estruturas dominadas e assuntos em aberto',
                  'Um resumo curto também vai no prompt',
                ],
                [
                  'Notas estruturadas entre sessões',
                  'O Sumarizador grava um cartão que a próxima sessão lê',
                  'É memória, não compactação de janela',
                ],
                [
                  'Chamadas especializadas',
                  'Tutor, Avaliador, Sumarizador e Reflector, cada um com prompt, modelo, raciocínio e saída estruturada',
                  'Não são subagentes autônomos',
                ],
              ],
            },
            {
              title: 'Padrões de fluxo e de projeto',
              columns: ['Padrão', 'No Lery', 'Origem e ressalva'],
              rows: [
                [
                  'Workflow, não agente',
                  'O código decide o próximo passo',
                  'Anthropic, Building effective agents',
                ],
                [
                  'Roteamento por regras',
                  'Nível de apoio, modo e nível CEFR, sem chamar modelo',
                  'Anthropic, Building effective agents',
                ],
                [
                  'Gerar, conferir, reescrever',
                  'Portão em código; uma reescrita com o motivo',
                  'Adaptação do evaluator-optimizer',
                ],
                [
                  'Avaliação adiada',
                  'A nota é calculada depois da fala',
                  'Fora do caminho que o aluno espera',
                ],
                [
                  'Reflexão com humano no ciclo',
                  'A contestação do aluno pode virar nota de calibração, versionada e limitada',
                  'Inspirado em Reflexion; efeito não medido',
                ],
                [
                  'Strategy + Adapter',
                  'Uma interface, várias implementações de provedor',
                  'Gamma et al.; só o Gemini foi medido',
                ],
                [
                  'Máquina de estados',
                  'O aparelho nunca grava enquanto fala',
                  'Padrão clássico',
                ],
                [
                  'Decisão local primeiro',
                  'Wake word, filtro de ruído e nota da repetição sem modelo',
                  'Sem custo de chamada',
                ],
              ],
            },
            {
              title: 'O que estudei e o que entrou',
              columns: ['Tema', 'No Lery'],
              rows: [
                [
                  'Tokens e custo',
                  'Raciocínio mínimo no tutor e no avaliador; script de custo (pnpm cost)',
                ],
                [
                  'Memória externa e episódica',
                  'Retrato do aluno e cartão de sessão',
                ],
                ['Tool calling', 'Quatro ferramentas pedagógicas'],
                [
                  'Papéis especializados e LLM como juiz',
                  'Chamadas por papel; juiz só no laboratório, como sinal secundário',
                ],
                [
                  'RAG com vetores',
                  'Não usado: os fatos de um aluno cabem num cartão estruturado',
                ],
                [
                  'LangChain e LangGraph',
                  'Não usados: o fluxo é curto e fica em código TypeScript próprio',
                ],
                ['MCP', 'Não usado'],
                ['Compressão da janela', 'Não usada como técnica própria'],
              ],
            },
          ],
          links: [
            { href: PATTERNS, label: 'Padrões em detalhe' },
            { href: REFERENCES, label: 'Referências' },
          ],
        },
        {
          id: 'ponte',
          title: 'Modo ponte',
          body: [
            'Iniciantes começam na própria língua: respondem a uma pergunta, ouvem como dizer aquilo em inglês e repetem. A máquina de estados e a nota da repetição são determinísticas e locais; o modelo só escreve a próxima pergunta e a frase alvo, em JSON estruturado. Se o modelo escolhesse o idioma, não daria para medir progresso.',
          ],
          figures: [
            slide(
              '06-bridge-pt',
              'Slide do modo ponte: o aluno diz “Ontem eu trabalhei o dia todo”, o Lery ensina “I worked all day”, a repetição é comparada palavra a palavra e recebe 86 de similaridade; quatro níveis de apoio, da ponte à imersão.',
            ),
          ],
        },
        {
          id: 'decisoes',
          title: 'Decisões e o que deu errado',
          blocks: [
            {
              kicker: 'Decisão',
              title: 'Código no lugar de um segundo modelo',
              text: 'Um verificador por LLM conferia o tamanho das respostas e custava cerca de 5 s antes de o tutor poder falar. Com menos raciocínio ficava mais barato, mas parava de contar palavras e deixava passar respostas acima do limite. Os limites de frases e palavras viraram poucas linhas de código, testáveis sem modelo.',
            },
            {
              kicker: 'Erro',
              title: 'Meu prompt quebrava minha regra',
              text: 'O tutor insistia em três frases quando o limite era duas. A causa não era o modelo ignorando a instrução: era o exemplo de correção dentro do próprio prompt, que tinha três frases. Corrigido o exemplo, as falhas de tamanho no nível B1 caíram de forma clara.',
            },
            {
              kicker: 'Erro',
              title: 'A sala não é o laboratório',
              text: 'No aparelho, parte das transcrições não tinha relação com o que foi dito, inclusive alucinações do Whisper em áudio fraco. Entraram um filtro de ruído e um filtro de alucinação. Ainda não medi de novo no aparelho, então não afirmo que o problema está resolvido.',
            },
          ],
        },
        {
          id: 'resultados',
          title: 'Resultados',
          body: [
            'Com alunos simulados, os turnos sem falha nas regras do projeto passaram de 76,7% para 91,7%. A latência mediana do tutor ficou em 2,8 s. No aparelho, a espera até a resposta ainda é de cerca de 6 s, lenta para uma conversa.',
          ],
          note: 'Contexto: alunos simulados A1, B1 e C1, 60 turnos por rodada; 91,7% é a média de quatro execuções (de 88,3% a 96,7%) e a referência de 76,7% é uma execução só, então parte da diferença é ruído. Os 2,8 s são só do tutor; o turno no servidor teve mediana de 2,7 s em 36 turnos. Os 6,0 s são no Pi, com voz comercial, em 12 turnos. Isso mede obediência às regras, não aprendizado.',
          figures: [
            slide(
              '07-results-pt',
              'Slide de resultados: gráfico de turnos sem falha, de 76,7% na referência a 91,7% de média em quatro execuções, e cartões com 2,7 s de turno no servidor (36 turnos), 6,0 s no Raspberry Pi (12 turnos), 15 de 15 na wake word v3 (uma pessoa) e 57% menos tokens no avaliador.',
            ),
          ],
        },
        {
          id: 'limites',
          title: 'Limites e próximos passos',
          list: [
            'Não houve estudo com alunos reais: nada aqui mostra que alguém aprende mais rápido ou fica menos ansioso.',
            'A latência p95 do tutor está fora da meta, e a espera no aparelho ainda precisa cair.',
            'A wake word v3 acertou 15 de 15, mas em 15 gravações de uma única pessoa: a minha voz.',
          ],
        },
      ],
    },
    en: {
      title: 'Lery AI',
      metaTitle: 'Lery AI: a screenless English voice tutor on a Raspberry Pi',
      description:
        'Engineering case study of Lery AI, a screenless voice tutor for spoken English on a Raspberry Pi: decisions, mistakes, evaluation and limits.',
      kicker: 'Case study · Computer Engineering capstone',
      lead: 'A screenless voice tutor for spoken English running on a Raspberry Pi. Computer Engineering capstone at UNISAL, graded 10/10.',
      facts: [
        { label: 'Role', value: 'Device, services, apps and evaluation lab' },
        { label: 'Year', value: '2026' },
        {
          label: 'Stack',
          value:
            'Python · TypeScript · Fastify · Gemini · PostgreSQL · React Native · React',
        },
      ],
      cover: cover(
        'en',
        'Lery cover: “Speak English. No screen.”, with the violet mascot, a sentence in Portuguese, the reply in English and a 91.7% figure for turns passing every rule with simulated students.',
      ),
      links: [{ href: REPO, label: 'Case study on GitHub' }],
      sections: [
        {
          id: 'problem',
          title: 'The problem',
          body: [
            'Many people study English for years and still freeze when they have to speak. The literature calls it foreign language speaking anxiety: fear of judgment blocks even those who know the grammar. The phone, where apps teach, also competes for attention. So: what if practice left the screen?',
          ],
          figures: [
            slide(
              '02-problem-en',
              'Slide “Studying is not enough to speak”: three barriers with sources. English is the most studied language in 154 countries (Duolingo, 2025); anxiety blocks speaking (Horwitz et al., 1986; Krashen, 1982); the mere presence of a phone consumes attention (Ward et al., 2017).',
            ),
          ],
        },
        {
          id: 'demo',
          title: 'Demo',
          video: {
            ...video,
            label: 'Lery demo on the real device, 94 seconds',
            caption:
              '94 seconds on the real device, with English subtitles. The video only downloads when you press play.',
          },
        },
        {
          id: 'device',
          title: 'The device',
          body: [
            'No screen, no keyboard: a Raspberry Pi 3 with a USB microphone, two speakers and a 16-LED ring. The ring shows the state of the conversation: yellow listening, green thinking, blue speaking. The wake word is detected on the device itself.',
          ],
          figures: [
            slide(
              '03-prototype-en',
              'Prototype slide: 3D-rendered exploded view with perforated cover, 16-LED ring, USB microphone, Raspberry Pi 3, USB sound card and two speakers; 108 mm wide and 184 mm tall.',
              'A 3D render of the prototype, not a photograph.',
            ),
          ],
        },
        {
          id: 'turn',
          title: 'Inside a turn',
          body: [
            'The device detects “Hey Lery” locally and records. A TypeScript service transcribes, assembles the context, asks the tutor for a draft and checks the level in code before anything is spoken. Grading happens afterwards so the learner does not wait. No provider keys live on the device.',
          ],
          figures: [
            slide(
              '05-talk-en',
              'Slide “Listen, think, speak”: wake word on the device; recording that stops after 1.4 s of silence; transcription, tutor and level gate in the service; voice sentence by sentence. No provider keys on the device.',
            ),
          ],
        },
        {
          id: 'context',
          title: 'Context engineering and patterns',
          body: [
            'The hard part was not calling a model, it was controlling context: deciding what it sees, when it sees it and how the reply is checked. The tutor prompt is built in layers, from what rarely changes to what changes every lesson. Learner details are fetched through tools when needed, and a card written at the end of a session is the memory for the next.',
            'Lery is not an autonomous agent: it is a fixed workflow that generates, checks in code and only then speaks. I chose predictability.',
          ],
          stack: {
            title: 'Layered context',
            from: 'Most stable',
            to: 'Most volatile',
            layers: [
              {
                name: 'Persona',
                changes: 'changes on deploy',
                content: 'Who the tutor is, and that the reply will be spoken.',
              },
              {
                name: 'Tutor style',
                changes: 'per learner',
                content: 'The chosen tone.',
              },
              {
                name: 'Learner snapshot',
                changes: 'per session',
                content: 'Recurring mistakes and open topics.',
              },
              {
                name: 'Session state',
                changes: 'per session',
                content: 'CEFR level rules and reply limit.',
              },
              {
                name: 'Lesson script',
                changes: 'per lesson',
                content: 'Guided lessons only; overrides general behavior.',
              },
            ],
          },
          figures: [
            slide(
              '04-arch-en',
              'Slide of one A1 turn inside the service: context built from stable to volatile (persona, learner snapshot, state, lesson script), a draft rejected and rewritten by the level gate in code, speech, and a session summary that becomes the next session’s memory.',
              'Illustrative example; the rules and limits are the ones in code.',
            ),
          ],
          tables: [
            {
              title: 'Context techniques',
              columns: ['Technique', 'In Lery', 'Caveat'],
              rows: [
                [
                  'Layered context',
                  'The stack above',
                  'Prompt cache gains were not measured',
                ],
                [
                  'Just-in-time retrieval',
                  'Tools for recent errors, mastered structures and open topics',
                  'A short snapshot is also in the prompt',
                ],
                [
                  'Structured notes across sessions',
                  'The summarizer writes a card the next session reads',
                  'Memory, not window compaction',
                ],
                [
                  'Single-purpose calls',
                  'Tutor, evaluator, summarizer and reflector, each with its own prompt, model, reasoning effort and structured output',
                  'Not autonomous sub-agents',
                ],
              ],
            },
            {
              title: 'Workflow and design patterns',
              columns: ['Pattern', 'In Lery', 'Origin and caveat'],
              rows: [
                [
                  'Workflow, not agent',
                  'Code decides the next step',
                  'Anthropic, Building effective agents',
                ],
                [
                  'Routing by rules',
                  'Support level, mode and CEFR level, with no model call',
                  'Anthropic, Building effective agents',
                ],
                [
                  'Generate, check, rewrite',
                  'A gate in code; one rewrite with the reason',
                  'Adapted from evaluator-optimizer',
                ],
                [
                  'Deferred evaluation',
                  'The grade is computed after speaking',
                  'Off the path the learner waits on',
                ],
                [
                  'Human-in-the-loop reflection',
                  'A disputed grade may become a versioned, capped calibration note',
                  'Inspired by Reflexion; effect not measured',
                ],
                [
                  'Strategy + Adapter',
                  'One interface, several provider implementations',
                  'Gamma et al.; only Gemini was measured',
                ],
                [
                  'State machine',
                  'The device never records while it talks',
                  'Classic pattern',
                ],
                [
                  'Local decision first',
                  'Wake word, noise gate and repetition score with no model',
                  'No call cost',
                ],
              ],
            },
            {
              title: 'What I studied and what made it in',
              columns: ['Topic', 'In Lery'],
              rows: [
                [
                  'Tokens and cost',
                  'Minimal reasoning on tutor and evaluator; a cost script (pnpm cost)',
                ],
                [
                  'External and episodic memory',
                  'Learner snapshot and session card',
                ],
                ['Tool calling', 'Four pedagogical tools'],
                [
                  'Specialized roles and LLM as judge',
                  'One call per role; the judge only in the lab, as a secondary signal',
                ],
                [
                  'Vector RAG',
                  'Not used: one learner’s facts fit in a structured card',
                ],
                [
                  'LangChain and LangGraph',
                  'Not used: the flow is short and lives in my own TypeScript',
                ],
                ['MCP', 'Not used'],
                [
                  'Context window compression',
                  'Not used as a technique of its own',
                ],
              ],
            },
          ],
          links: [
            { href: PATTERNS, label: 'Patterns in detail' },
            { href: REFERENCES, label: 'References' },
          ],
        },
        {
          id: 'bridge',
          title: 'Bridge mode',
          body: [
            'Beginners start in their own language: answer a question, hear how to say it in English, repeat it. The state machine and the repetition score are deterministic and local; the model only writes the next question and the target sentence, as structured JSON. If the model picked the language, progress could not be measured.',
          ],
          figures: [
            slide(
              '06-bridge-en',
              'Bridge mode slide: the student says “Ontem eu trabalhei o dia todo”, Lery teaches “I worked all day”, the repetition is compared word by word and scores 86 in similarity; four support levels from bridge to immersion.',
              'The Portuguese lines are intentional: that is what the learner says.',
            ),
          ],
        },
        {
          id: 'decisions',
          title: 'Decisions and what went wrong',
          blocks: [
            {
              kicker: 'Decision',
              title: 'Code instead of a second model',
              text: 'An LLM reviewer checked reply length and cost about 5 s before the tutor could speak. With less reasoning it got cheaper and stopped counting words, letting over-length replies through. Sentence and word limits became a few lines of code, testable without a model.',
            },
            {
              kicker: 'Mistake',
              title: 'My prompt broke my own rule',
              text: 'The tutor kept using three sentences against a limit of two. The model was not ignoring the instruction: the correction example inside my own prompt had three sentences. Fixing the example clearly reduced length failures at B1.',
            },
            {
              kicker: 'Mistake',
              title: 'The room is not the lab',
              text: 'On the device, some transcriptions had nothing to do with what was said, including Whisper hallucinations on weak audio. I added a noise gate and a hallucination filter. I have not re-measured on the device yet, so I do not claim it is solved.',
            },
          ],
        },
        {
          id: 'results',
          title: 'Results',
          body: [
            'With simulated students, turns passing every project rule went from 76.7% to 91.7%. Median tutor latency is 2.8 s. On the device the wait for a reply is still about 6 s, which is slow for a conversation.',
          ],
          note: 'Context: simulated A1, B1 and C1 students, 60 turns per run; 91.7% is the mean of four runs (88.3% to 96.7%) and the 76.7% baseline is a single run, so part of the gap is noise. The 2.8 s is the tutor alone; the whole server turn had a median of 2.7 s over 36 turns. The 6.0 s is on the Pi with a commercial voice over 12 turns. This measures rule adherence, not learning.',
          figures: [
            slide(
              '07-results-en',
              'Results slide: chart of turns with no failed rule, from 76.7% at baseline to a 91.7% mean over four runs, and cards with 2.7 s median server turn (36 turns), 6.0 s on the Raspberry Pi (12 turns), 15 of 15 for wake word v3 (one person) and 57% fewer evaluator tokens.',
            ),
          ],
        },
        {
          id: 'limits',
          title: 'Limits and next steps',
          list: [
            'No study with real learners: nothing here shows that anyone learns faster or feels less anxious.',
            'p95 tutor latency misses its target, and the wait on the device still has to come down.',
            'Wake word v3 scored 15 of 15, but over 15 recordings of a single person: my own voice.',
          ],
        },
      ],
    },
  },
}
