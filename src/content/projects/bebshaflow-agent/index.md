---
title: "AI Support and Order Agent (BebshaFlow)"
tagline: "An AI support and order agent for online sellers. It chats with customers, answers product questions, and collects orders."
summary: "An AI support and order agent for online sellers. It answers product and price questions from seller data, never invents a price, handles bargaining within a seller-set limit, collects order details, hands off to a human when needed, and sends a daily report. Built as my own product project and presented as project proof, not as client work."
status: published
verified: true
category: Automation
stage: built
stageNote: "Built and tested end to end as my own product project. Presented as project proof, not as client work. No client or revenue claim."
kind: "AI support agent"
role: "Builder"
stack: ["n8n", "Messenger", "OpenRouter", "Google Sheets", "Cloudflare"]
tags: ["AI support agent", "Order collection", "Human handoff"]
accent: "#ff6a3d"
featured: true
workflow: ["Messenger", "AI Agent", "Price Guard", "Order Sheet", "Human Handoff"]
order: 1
links:
  demo: https://aim-api.aim-api.workers.dev/
---

## Overview

An AI support and order agent for online sellers. It chats with customers, answers product questions, and collects orders.

## What it does

- Answers product and price questions from seller data
- Never invents a price
- Handles bargaining within a seller-set limit
- Collects order details
- Hands off to a human when needed
- Sends a daily report

## Build detail

10 n8n workflows, Messenger, OpenRouter, Google Sheets, and a Cloudflare dashboard. Tested end to end, including price guard, bargaining limit, order capture, and human handoff paths.

## Honest note

Built as my own product project. I am presenting it as project proof, not as client work, with no client or revenue claim.
