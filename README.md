# 🚀 Central de Monitoramento de Missões Espaciais - App Cross-Platform

## 🌌 Visão Geral
Este projeto é uma aplicação mobile desenvolvida em **React Native + Expo**, simulando um painel de controle de alta tecnologia para monitoramento de missões espaciais. O aplicativo foi projetado para oferecer uma experiência imersiva, transformando o dispositivo móvel em uma interface de telemetria em tempo real, essencial para a sobrevivência de tripulações em órbita.

## 🛠️ Arquitetura Técnica e Funcionalidades

### 📈 Dashboard de Telemetria Dinâmico
- **Monitoramento em Tempo Real:** Visualização instantânea de 4 métricas críticas: Energia, Comunicações, Estabilidade Orbital e Status dos Sensores.
- **Visualização Contextual:** Utilização de cores e tipografia temática (Space Mono) para facilitar a leitura rápida de dados técnicos.

### ⚠️ Sistema Inteligente de Alertas (Threshold Monitoring)
O aplicativo monitora constantemente os parâmetros e dispara alertas visuais automáticos em níveis críticos:
- **Energia:** Alerta abaixo de 20%.
- **Comunicações:** Aviso de sinal fraco abaixo de 30%.
- **Estabilidade:** Perigo de desintegração orbital abaixo de 50%.
- **Sensores:** Alerta imediato se o status for definido como "Critical".

### 📝 Painel de Comando (Formulário de Controle)
- **Atualização de Parâmetros:** Interface para técnicos de solo ajustarem os níveis da missão manualmente.
- **Validação de Dados:** Sistema de proteção que impede a entrada de dados inválidos (ex: valores fora de 0-100% ou campos vazios), garantindo a integridade da simulação.

### 💾 Persistência e Estado Global
- **Context API:** Centralização da verdade dos dados da missão, permitindo que alterações na tela de controle reflitam instantaneamente no Dashboard.
- **AsyncStorage:** Implementação de persistência local para que o progresso da missão e as configurações sejam mantidos mesmo após o fechamento do aplicativo.

## 🎨 Design System (Thematic UI)
- **Tema:** Dark Mode profundo (#000) para simular o vácuo do espaço.
- **Acentos:** Neon Cyan (#00ffff) para dados operacionais e Red Alert (#ff4444) para estados de emergência.
- **Tipografia:** Uso da fonte `SpaceMono` da Google Fonts para uma estética de console de comando.

## 🚀 Tecnologias Utilizadas
- **React Native (v0.85)**
- **Expo (v56)** com **Expo Router**
- **TypeScript** para segurança de tipos
- **Context API** para gerenciamento de estado
- **AsyncStorage** para armazenamento local
- **FontAwesome Icons** para simbolismo intuitivo

## Integrantes
- Rafael do Nascimento Silva – RM: 566263
- Guilherme Morais de Assis - RM: 564198

## Como Executar
1. Instale as dependências: `npm install`
2. Inicie o projeto: `npx expo start`
