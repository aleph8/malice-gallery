---
title: Mirai
order: 3
period: "2016"
family: Botnet
component: Un cliente para dispositivos conectados
caption: "En 2016, Mirai reunió cámaras, grabadores y otros dispositivos conectados en una red controlada a distancia. Uno de sus ataques afectó a Dyn, una empresa que ayudaba a los navegadores a encontrar muchos sitios web."
image: ../../assets/art/mirai.png
alt: "Fractal cobrizo y violeta con haces que se abren hacia los bordes y filamentos entrelazados."
---
## Muchos aparatos, un solo ataque

Una *botnet* es una red de equipos comprometidos que alguien puede coordinar a distancia. Mirai aprovechó que muchos dispositivos conectados se podían alcanzar desde Internet y conservaban contraseñas de fábrica. El 21 de octubre de 2016, un ataque contra Dyn saturó parte de su servicio de resolución de nombres, el sistema que traduce los nombres de los sitios web en direcciones. Para muchas personas, el resultado fue el mismo: páginas habituales que dejaron de cargar. [Antonakakis y colaboradores, «Understanding the Mirai Botnet»](https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis)

## La seguridad de lo que compramos

Una cámara puede seguir cumpliendo su función mientras contribuye a una avalancha de tráfico contra un tercero. Mirai hizo visible el coste colectivo de fabricar, vender y mantener dispositivos conectados: las decisiones sobre contraseñas y actualizaciones de un producto pueden afectar a personas que nunca lo han comprado. También mostró cuánto dependen distintos sitios de servicios de Internet compartidos. [Estudio de USENIX sobre el crecimiento y los ataques de Mirai](https://www.usenix.org/conference/usenixsecurity17/technical-sessions/presentation/antonakakis)

## La muestra expuesta

La muestra expuesta corresponde a un cliente ARM, un programa que podía ejecutarse en uno de los dispositivos de la botnet. [MalwareMustDie, análisis original del cliente ARM](https://blog.malwaremustdie.org/2016/09/)
