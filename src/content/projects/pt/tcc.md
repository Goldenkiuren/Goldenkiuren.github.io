---
title: Exploração e Aproveitamento em Busca Evolutiva de Arquiteturas Neurais Guiada por LLMs
summary: Meu TCC. Modelos de linguagem estão sendo usados para escolher como uma busca automática altera arquiteturas de redes neurais. Testei o que eles realmente acrescentam e quando ajudam ou atrapalham a busca.
category: research
year: '2026'
context: TCC, UFRGS
tags: [Python, LLMs, NAS, Algoritmos evolutivos, NAS-Bench-201, Ollama, OpenRouter, SLURM]
repo: https://github.com/Goldenkiuren/llm-nas-exploration-exploitation
image: /images/tcc-methods.jpg
imageFull: /images/tcc-methods-2x.jpg
imageAlt: Diagrama do método. Cinco tipos de modelo e o espaço de busca do NAS-Bench-201 alimentam uma ordenação em cache dos vizinhos de cada arquitetura, que move as três etapas, ordenação, busca e mistura, além da busca sem repetição
order: 1
---

## A pergunta

Projetar uma rede neural envolve escolher sua arquitetura, as camadas e como elas se conectam. A busca de arquiteturas neurais (NAS) passa essa tarefa para um algoritmo que propõe arquiteturas, treina cada uma e compara os resultados. O treino é quase todo o custo, e os primeiros métodos chegaram a gastar milhares de dias de GPU numa só busca, então achar boas arquiteturas com menos tentativas economiza recursos reais.

Na NAS evolutiva, as arquiteturas são indivíduos, como num algoritmo genético. Uma boa arquitetura vira o pai, um pedaço dela é alterado, o que se chama mutação, e o filho entra na população. A alteração costuma ser aleatória. Trabalhos recentes pedem a um grande modelo de linguagem (LLM) que a escolha, com o conhecimento que o modelo traz do treino. Esses métodos costumam ser avaliados só pela melhor arquitetura que encontram, o que mistura o que o modelo sabe, com que frequência ele erra e o que as escolhas dele fazem com a própria busca. Um LLM tende a dar a mesma resposta para a mesma arquitetura, então a busca pode acabar percorrendo os mesmos caminhos várias vezes.

Meu TCC pergunta como esse conhecimento prévio muda o equilíbrio entre exploração, visitar regiões novas do espaço de arquiteturas, e aproveitamento, refinar o que já se sabe ser bom. Medi esses efeitos separadamente no NAS-Bench-201, um benchmark em que todas as 15.625 arquiteturas já foram treinadas, então conferir qualquer escolha é consultar uma tabela e a melhor resposta é sempre conhecida. Testei 25 configurações de modelos, entre LLMs de texto, modelos de espaço de estados, modelos de decisão, que pontuam as opções em vez de escrever texto, leituras de logits, que usam a probabilidade que um LLM dá a cada opção, e um modelo de linguagem de difusão.

## Três etapas

1. **Ordenação.** Para cada arquitetura, cada modelo ordena os 24 vizinhos dela, as arquiteturas a uma edição de distância, e o benchmark confere o quanto cada escolha era boa de verdade. Controles verificam o efeito da ordem de apresentação, dos nomes de operações anonimizados e de chamadas repetidas.
2. **Busca.** A primeira escolha do modelo vira a mutação da evolução regularizada, uma busca evolutiva padrão em que a arquitetura mais antiga sai da população a cada passo. Ela é comparada com a mutação aleatória e com operadores de controle que isolam determinismo e conhecimento, como um oráculo que sempre escolhe o vizinho realmente melhor. Uma segunda versão nunca repete uma arquitetura.
3. **Mistura.** A mutação guiada pelo modelo é misturada com a mutação aleatória, usada numa fração ε das vezes, para encontrar a mistura que torna a busca mais eficiente.

## O que encontrei

- A maioria dos modelos escolhe a melhor mutação mais vezes que o acaso. Só um supera uma regra escrita à mão que troca a operação mais fraca pela mais forte, e mesmo esse empata com ela no arrependimento médio, a acurácia perdida em média em relação à melhor escolha possível. Perguntados diretamente, os modelos declaram uma ordem das operações, e a regra com essa ordem escolhe melhor que o próprio modelo em 19 dos 25 modelos.
- Seguir sempre a primeira escolha do modelo leva ao colapso da exploração, porque a busca fica percorrendo os mesmos poucos caminhos. Com duas exceções parciais, essas buscas raramente encontram o ótimo global, a melhor arquitetura do benchmark, enquanto o oráculo, igualmente determinístico, quase sempre o encontra. Misturar mutações aleatórias desfaz o colapso. Para dois modelos 10% bastam, e a maioria precisa de 40% a 60%.
- Com dois modelos de decisão, a busca chega ao ótimo treinando cerca de metade das arquiteturas distintas que a mutação aleatória precisa. O ganho se repete com novas sementes. Com as mesmas escolhas ele também aparece no CIFAR-100, onde é menor, e, para um dos dois, no ImageNet16-120.
- Seguir a ordenação do modelo pulando arquiteturas já avaliadas também evita o colapso, sem nenhum parâmetro para ajustar, e no CIFAR-10 torna a busca mais rápida que a mutação aleatória para a maioria dos modelos. Usada nesse operador, a regra escrita à mão iguala ou supera a maioria dos melhores modelos, mas só porque a ordem das operações dela é a certa. Com a maioria das 120 ordens possíveis, a busca fica mais lenta que a aleatória.

Neste benchmark, o que acelera a busca sem repetição é o conhecimento prévio correto sobre as operações, venha ele de um modelo ou de uma regra escrita à mão.

## Sobre o trabalho

O TCC teve orientação de Joel Luís Carbonera e coorientação de Gustavo Ribeiro Kremer, no Instituto de Informática da UFRGS, e recebeu conceito A. A maioria dos modelos rodou localmente, pelo Ollama ou direto na GPU, os outros pela API do OpenRouter, e parte do trabalho de GPU rodou como jobs SLURM no cluster do PCAD.

O repositório tem o código, todas as respostas dos modelos e os resultados. O código está sob a licença MIT e os resultados e figuras sob CC BY 4.0. O texto do TCC vai ser linkado aqui quando estiver no LUME.
