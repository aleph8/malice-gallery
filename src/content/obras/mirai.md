---
title: Mirai
order: 3
period: "2016"
family: Botnet
component: Un cliente para dispositivos conectados
caption: "En 2016, Mirai reunió cámaras, grabadores y otros dispositivos conectados en una red controlada a distancia. Uno de sus ataques afectó a Dyn, una empresa que ayudaba a los navegadores a encontrar muchos sitios web."
image: ../../assets/art/mirai.png
alt: "Fractal cobrizo y violeta con haces que se abren hacia los bordes y filamentos entrelazados."
sources:
  - id: usenix
    author: "Antonakakis y colaboradores · USENIX Security"
    title: "Understanding the Mirai Botnet"
    note: "Estudio sobre el crecimiento de Mirai, sus dispositivos y sus ataques."
    url: "https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis"
  - id: malwaremustdie
    author: "MalwareMustDie"
    title: "Análisis original de Linux/Mirai"
    note: "Informe técnico del cliente ARM que se usó para la obra."
    url: "https://blog.malwaremustdie.org/2016/09/"
---
## Muchos aparatos, un solo ataque

Una *botnet* es una red de equipos comprometidos que alguien puede coordinar a distancia. Mirai aprovechó que muchos dispositivos conectados se podían alcanzar desde Internet y conservaban contraseñas de fábrica. El 21 de octubre de 2016, un ataque contra Dyn saturó parte de su servicio de resolución de nombres, el sistema que traduce los nombres de los sitios web en direcciones. Para muchas personas, el resultado fue el mismo: páginas habituales que dejaron de cargar. <a class="citation" href="#fuente-usenix" aria-label="Referencia 1: Antonakakis y colaboradores · USENIX Security">1</a>

## La seguridad de lo que compramos

Una cámara puede seguir cumpliendo su función mientras contribuye a una avalancha de tráfico contra un tercero. Mirai hizo visible el coste colectivo de fabricar, vender y mantener dispositivos conectados: las decisiones sobre contraseñas y actualizaciones de un producto pueden afectar a personas que nunca lo han comprado. También mostró cuánto dependen distintos sitios de servicios de Internet compartidos. <a class="citation" href="#fuente-usenix" aria-label="Referencia 1: Antonakakis y colaboradores · USENIX Security">1</a>

## La muestra expuesta

La muestra expuesta corresponde a un cliente ARM, un programa que podía ejecutarse en uno de los dispositivos de la botnet. <a class="citation" href="#fuente-malwaremustdie" aria-label="Referencia 2: MalwareMustDie">2</a>
