---
title: Exploration and Exploitation in LLM-Guided Evolutionary Neural Architecture Search
summary: My bachelor's thesis. Language models are being used to choose how an automated search changes neural network architectures. I tested what they really add, and when they help or get the search stuck.
category: research
year: '2026'
context: Bachelor's thesis, UFRGS
tags: [Python, LLMs, NAS, Evolutionary algorithms, NAS-Bench-201, Ollama, OpenRouter, SLURM]
repo: https://github.com/Goldenkiuren/llm-nas-exploration-exploitation
image: /images/tcc-methods.jpg
imageFull: /images/tcc-methods-2x.jpg
imageAlt: Diagram of the method. Five kinds of model and the NAS-Bench-201 search space feed a cached ranking of every architecture's neighbors, which drives the three stages, ranking, search and mixing, plus the search without repetition
order: 1
---

## The question

Designing a neural network means choosing its architecture, the layers and how they connect. Neural architecture search (NAS) hands that job to an algorithm that proposes architectures, trains them and compares the results. Training is almost all of the cost, and the first methods spent thousands of GPU days on a single search, so finding good architectures with fewer tries saves real resources.

In evolutionary NAS, architectures are individuals, as in a genetic algorithm. A good architecture is picked as the parent, one piece of it is changed, which is called a mutation, and the child joins the population. The change is usually random. Recent work asks a large language model (LLM) to choose it instead, using what the model learned in training. These methods are usually judged only by the best architecture they find, which mixes up what the model knows, how often it is wrong and what its choices do to the search itself. An LLM tends to give the same answer to the same architecture, so the search can end up walking the same paths again and again.

My thesis asks how this prior knowledge changes the balance between exploration, visiting new parts of the space of architectures, and exploitation, refining what is already known to be good. I measured these effects apart on NAS-Bench-201, a benchmark where all 15,625 architectures were already trained, so checking any choice is a table lookup and the best answer is always known. I tested 25 model configurations, including text LLMs, state-space models, decision models, which score the options instead of writing text, logit readouts, which take the probability an LLM gives each option, and a diffusion language model.

## Three stages

1. **Ranking.** For every architecture, each model ranks its 24 neighbors, the architectures one edit away, and the benchmark checks how good each choice really was. Controls check the effect of presentation order, anonymized operation names and repeated calls.
2. **Search.** The model's first choice becomes the mutation of regularized evolution, a standard evolutionary search in which the oldest architecture leaves the population at every step. It is compared with random mutation and with control operators that isolate determinism and knowledge, such as an oracle that always picks the truly best neighbor. A second version never repeats an architecture.
3. **Mixing.** Model-guided mutation is mixed with random mutation, used a fraction ε of the time, to find the mix that makes the search most efficient.

## What I found

- Most models pick the best mutation more often than chance. Only one beats a hand-written rule that replaces the weakest operation with the strongest, and even that one ties with it in mean regret, the accuracy lost on average against the best possible choice. Asked directly, the models state an order of the operations, and the rule with that order picks better than the model itself for 19 of the 25 models.
- Always following the model's first choice collapses exploration, since the search keeps walking the same few paths. With two partial exceptions these searches rarely find the global optimum, the best architecture in the benchmark, while the oracle, just as deterministic, almost always does. Mixing in random mutations undoes the collapse. For two models 10% is enough, and most need 40% to 60%.
- With two decision models, the search reaches the optimum while training about half as many distinct architectures as random mutation. The gain replicates on fresh seeds. With the same choices it also holds on CIFAR-100, where it is smaller, and for one of the two on ImageNet16-120.
- Following the model's ranking while skipping architectures already evaluated also prevents the collapse, with no parameter to tune, and on CIFAR-10 it makes the search faster than random mutation for most models. Used as this operator, the hand-written rule matches or beats most of the best models, but only because its order of the operations is the right one. With most of the 120 possible orders, the search becomes slower than random.

On this benchmark, what speeds up the search without repetition is correct prior knowledge about the operations, whether it comes from a model or from a hand-written rule.

## About the work

The thesis was advised by Joel Luís Carbonera and co-advised by Gustavo Ribeiro Kremer at the Institute of Informatics of UFRGS, and it was graded A. Most models ran locally, through Ollama or directly on the GPU, the others through the OpenRouter API, and part of the GPU work ran as SLURM jobs on the PCAD cluster.

The repository has the code, every model answer and the results. The code is under the MIT License and the results and figures under CC BY 4.0. The thesis text (in Portuguese) will be linked here once it is in the UFRGS repository.
