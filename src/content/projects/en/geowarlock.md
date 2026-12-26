---
title: GeoWarlock
subtitle: Guessing the city of a street photo with Vision Transformers and DINOv2
summary: Guesses which city a street photo was taken in, comparing a ViT with frozen and fine-tuned DINOv2 on 286k images from 28 cities, and learns new cities from a folder of photos in seconds.
category: ai
year: '2025'
tags: [Python, PyTorch, Computer vision, Vision Transformers, DINOv2, K-Means, scikit-learn, Mapillary]
repo: https://github.com/Goldenkiuren/GeoWarlock
image: /images/geowarlock.jpg
imageAlt: The GeoWarlock viewer, with four models guessing a Nairobi street photo and their guesses marked on a pixel world map
order: 3
---

## The idea

Given a street-level photo, GeoWarlock guesses which of 28 cities it was taken in, from Amsterdam and Tokyo to São Paulo and Buenos Aires. It goes only by how the place looks, without reading signs or shop names. It compares three Vision Transformers trained on 286k street images. One is a ViT-B/16 pretrained on ImageNet, and the other two are DINOv2, frozen, where only a small classifier on top learns the cities, and fine-tuned, where the whole network does. It can also learn new cities from a folder of photos in a few seconds.

## The app

A local web viewer, in English or Portuguese, runs the models side by side.

<figure class="demo">
<video autoplay muted loop playsinline preload="metadata" width="960" height="600" poster="../../../video/geowarlock-demo.jpg" aria-label="Three models guess an example photo, a heatmap shows where they looked, two new cities are taught from a folder of photos, the new model recognizes a Nairobi street the others miss, and a batch of photos is scored">
<source src="../../../video/geowarlock-demo.mp4" type="video/mp4" />
</video>
<figcaption>A real session with the released models on a GPU, nothing simulated. Waits are sped up 3× and the rest 1.25×. Photos from Google Street View and Mapillary.</figcaption>
</figure>

- **Guess a photo.** Drop or paste a photo and every model answers with its top three, with the first guesses marked on a pixel world map. You can mark where the photo was really taken to see who got it right.
- **Where it looked.** A heatmap blurs each part of the photo in turn and measures how much the model's confidence drops, which shows the parts its answer depends on.
- **Test a batch.** Drop a folder of photos named after their cities and each model gets a score.
- **Teach a city.** Drop a folder with photos of new cities. The frozen DINOv2 learns them in seconds, and its score on the cities it already knew stays the same.

## An example

One of the 140 Street View screenshots in the test set, taken in Boston.

<div class="geo-example">

![A street corner in Boston with red brick buildings, a crosswalk and the Gary Drug Co. storefront](../images/geowarlock-boston.jpg)

<p class="geo-caption">Boston · Imagery © Google</p>

| Model | 1st guess | 2nd | 3rd |
|---|---|---|---|
| DINOv2 frozen | **Boston 17.0% ✓** | Toronto 14.5% | London 12.3% |
| DINOv2 fine-tuned | Toronto 25.7% | Copenhagen 10.3% | London 8.7% |
| ViT-B/16 | Copenhagen 46.2% | Buenos Aires 33.4% | Paris 3.5% |

</div>

Only the frozen DINOv2 gets it right, by a small margin over Toronto. The fine-tuned DINOv2 leaves Boston out of its top three, and the ViT is the most confident of the three while placing the photo in Europe.

Any place outside the 28 gets the closest-looking city the model knows, until it is taught as a new city. Porto Alegre isn't one of the 28, and for a photo of Campus do Vale, at UFRGS, the frozen DINOv2 answers São Paulo.

## How it works

1. **Data.** The images come from the Mapillary Street-Level Sequences dataset. Night images and dashboard captures are filtered out, so the models learn from daytime street views. Cities with fewer than 200 usable images are dropped, which leaves 233k images for training and 53k for validation.
2. **No leakage between splits.** Mapillary images come in sequences along the same street, so a random split would put near-duplicates on both sides and inflate the results. Each city's GPS coordinates are clustered with K-Means, and one whole cluster becomes the validation set.
3. **Class balance.** The number of images per city varies a lot, so a weighted sampler makes every city equally likely in each batch.
4. **Models.** Each model has two parts, a large pretrained backbone that turns the photo into features and a small classification head that picks the city from them. All three use the same head. Frozen means the backbone stays exactly as it was pretrained and only the head is trained, while fine-tuning adjusts the whole network.
5. **Inference.** Each photo is cut into five crops, the four corners and the center, and the averaged prediction over the crops gives the top three cities.

| | ViT-B/16 | DINOv2 frozen | DINOv2 fine-tuned |
|---|---|---|---|
| Backbone | ViT-B/16, ImageNet-1k | DINOv2 ViT-B/14 | DINOv2 ViT-B/14 |
| Trained parameters | all | head only | all |
| Learning rate | 10⁻⁴ | 10⁻³ | 5 × 10⁻⁶ backbone, 10⁻⁴ head |

All three use AdamW with a cosine schedule, label smoothing, mixed precision and augmentation with random crops, color jitter, rotations and flips.

To teach a new city, only one new output per city is added to the head, and everything already trained stays exactly as it was. The new outputs learn from your photos and also from 120 saved examples of each original city, which teach them not to answer for photos of the old cities. The examples are kept in the backbone's compact form, so the 57 GB training set isn't needed.

## Results

Each model was trained for 5 epochs and tested two ways, on a validation split of the training data and on 140 Google Street View screenshots, 5 per city. The screenshots are the harder test, since they come from a different source than the training images.

| Model | Validation accuracy | Street View top-1 |
|---|---|---|
| ViT-B/16 | 83.5% | 45.0% |
| DINOv2 frozen | 92.6% | **73.6%** |
| DINOv2 fine-tuned | **94.6%** | 72.9% |

- **DINOv2 wins by a lot.** It is about 9 points ahead of the ViT on validation and about 28 points ahead on Street View.
- **Fine-tuning DINOv2 didn't pay off.** It had the best validation score but did slightly worse on Street View, and when it was wrong it was more often wrong about the continent too. Training only the head was cheaper and generalized better.
- **The frozen DINOv2 got all 60 European screenshots right.** North America was its weakest continent, at 83%.

Teaching Amman and Nairobi, two cities left out of training, from 40 photos each takes about 3 seconds on a GPU. The new model guessed 14 of 16 held-back photos right, and its score on the original 28 cities stays exactly the same.
