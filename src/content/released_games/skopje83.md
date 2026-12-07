---
title: "Skopje '83"
description: "Open-world rogue-lite survival FPS with co-op multiplayer, procedural generation and crafting."
studio: "Dark-1 Games"
role: "Gameplay Engineer (one of two engineers)"
years: "2021 – 2022"
platforms: ["Steam"]
tech: ["C#", "Unity", "Multithreading", "P2P networking"]
order: 2
thumb: "/media/skopje83_thumb.jpg"
trailer: "/media/skopje83_trailer.mp4"
links:
  - label: "Steam page"
    url: "https://store.steampowered.com/app/1211980/Skopje_83/"
---

## Overview

One of two engineers on the project. I built multithreaded procedural generation, large-world streaming, P2P multiplayer and AI systems, along with vehicles, animation, and editor and visual debugging tools.

## Challenges

- Stream a large open world in real time with no loading screens.
- Keep the sharp shadows the art style needs under deferred rendering.
- Add networking on top of an already-built base game.

## Approach

- Multithreaded serialization of world elements, loaded into memory and generated at runtime for world streaming.
- Serialized lighting data to keep sharp shadows in baked-lighting scenes.
- Low-impact hooking of a P2P networking layer, with deterministic RPCs and sync procedures.

## Results

- Performant world streaming and fast loading.
- Visual integrity preserved without real-time shadows.
- Multiplayer added through quick iteration rather than a full refactor.

## Technical highlights

- Highly optimized serialization and generation of large gameplay assets
- Multithreaded serialization of lighting data and shadow volumes for non-dynamic lighting
- Robust state machine and blackboard systems
- AI perception with explicit sensor separation
- P2P multiplayer and network synchronization
