---
title: "Once Upon A Puppet"
description: "3D puzzle-platformer built in Unity and released on PC and consoles."
studio: "Flatter Than Earth"
role: "Gameplay Engineer (one of two engineers)"
years: "2022 – 2024"
platforms: ["Steam", "PlayStation", "Xbox", "Switch"]
tech: ["C#", "Unity", "Console SDKs", "Editor tooling"]
order: 1
thumb: "/media/ouap_thumb.jpg"
trailer: "/media/ouap_trailer.mp4"
links:
  - label: "Steam page"
    url: "https://store.steampowered.com/app/1904880/Once_Upon_A_Puppet/"
---

## Overview

One of two engineers on the project. I handled the gameplay engineering: core mechanics, enemy AI and combat, custom IK and animation state logic, world streaming, design and editor tools, optimization and console platform integration.

## Challenges

- Make aiming in 3D feel intuitive while the camera only moves in 2D.
- Build enemies that react to player actions through a robust sensory system.
- Avoid loading screens in asset-heavy scenes with many active renderer features and advanced shading.
- Hit console performance targets on PlayStation, Xbox and Switch.

## Approach

- Player-controlled yaw rotation for the light-beam direction.
- A biased target-filtering system for auto-aim that assists with pitch while keeping inputs simple.
- Component-based enemy AI with a sensory system that reacts to the player.
- Asset and scene streaming that loads content in the background instead of behind loading screens.
- Multi-stage optimization and logic culling for console targets.

## Results

- Intuitive, easy-to-learn beam targeting.
- Threat-level or distance-based enemy targeting that makes the unusual aiming easy to use.
- **Frame time cut from ~17 ms to under 7 ms** and **memory allocations reduced 3×** on console targets.
- Released on Steam, PlayStation, Xbox and Switch.

## Tools for the team

- Editor tools for faster iteration on enemy design.
- Tools for setting up asset and scene streaming.
- An event-based system that let non-technical staff integrate content easily.

## Technical highlights

- Robust component-based enemy AI and sensory strategies
- Lightweight deterministic IK
- Multi-stage optimization and logic-culling system
- Console platform API integration
