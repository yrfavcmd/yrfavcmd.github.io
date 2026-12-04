---
slug: nanolog01
title: "Nano Research Log 01: How Nano Came to Life"
type: Research
summary: "Nano began with two words I came across in robotics research: introspective perception. This first log shares why they stayed with me."
tags:
  - Robotics
  - Nano
  - Introspective Perception
  - Computer Vision
authors:
  - C.M.D (Chidinma Miracle Deborah)
abstract: Nano is my ongoing robotics research project. It started when I came across introspective perception, a term researchers use for robots that learn to predict when their own perception is likely to fail. This log explains how that idea links human vision to robot vision and what Nano hopes to explore. Later logs will share the method and the data.
references:
  - "Daftry, S., Zeng, S., Bagnell, J. A. and Hebert, M. Introspective Perception: Learning to Predict Failures in Vision Systems. arXiv:1607.08665, 2016."
  - Rabiee, S. and Biswas, J. Introspective Perception for Mobile Robots. Artificial Intelligence, vol. 324, 103999, 2023.
date: 2026-12-03
draft: false
series: Nano Logs
seriesOrder: 1
project: nano
---

## Where it started

Nano began with two words: **introspective perception**. I came across the term while reading robotics research, and it stayed with me. Researchers use it for a robot that does more than see the world. It also learns to predict when its own seeing is likely to be wrong.

## How humans do it

Think about walking into a dark room or driving through heavy rain. Your eyes still send signals, yet something in you knows not to trust them fully. You slow down, squint, reach out a hand. Human vision carries a quiet sense of its own reliability, and we adjust what we do to match it.

Most robots lack that sense. A camera and a vision model will answer in fog, glare or darkness with the same confidence they show on a clear day. That gap between seeing and *knowing how well you see* is where things go wrong.

> A robot that knows when its own eyes might be failing can choose to slow down, look again or ask for help.

## Where Nano fits

Nano brings that human habit to a small robot. Inspired by introspective perception and by self modeling, it explores how a machine can look inward: learning about its own body and judging how far it can trust its own sight.

![The loop Nano repeats](figures/nano_loop.svg "Figure 1. The loop Nano repeats: act, sense, compare, update.")

## Where it is going

Nano is still early. Current work covers testing and careful manual data handling. My hope is for the work on Nano to be proven through real results, and to become open source one day so others can learn from it and build on it.

> [!NOTE] To be continued
> Log 02 will share the setup, the first data and what I am learning along the way.
