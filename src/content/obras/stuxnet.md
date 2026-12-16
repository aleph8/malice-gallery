---
title: Stuxnet
order: 2
period: "2010"
family: Sabotaje industrial
component: Una biblioteca que se interponía entre el operador y la máquina
caption: "Stuxnet salió a la luz en 2010. La investigación lo vinculó con el programa nuclear iraní y mostró cómo un programa podía alterar el funcionamiento de maquinaria industrial mientras ocultaba parte de los cambios a sus operadores."
image: ../../assets/art/stuxnet.png
alt: "Fractal verde azulado con ramificaciones luminosas y ondas que se tuercen alrededor de un centro oscuro."
sources:
  - id: symantec
    author: "Symantec Security Response"
    title: "W32.Stuxnet Dossier"
    note: "Sección «Modifying PLCs». Análisis técnico de la interacción con los controladores industriales."
    url: "https://www.broadcom.com/doc/security-response-w32-stuxnet-dossier-11-en#page=36"
  - id: natanz
    author: "Institute for Science and International Security"
    title: "Stuxnet Malware and Natanz"
    note: "Informe sobre el vínculo entre Stuxnet y la planta de enriquecimiento de Natanz."
    url: "https://isis-online.org/isis-reports/stuxnet-malware-and-natanz-update-of-isis-december-22-2010-reportsupa-href1"
  - id: ics-cert
    author: "ICS-CERT"
    title: "Primary Stuxnet Indicators"
    note: "Pág. 2. Identificación del componente que sustituyó a la biblioteca de STEP 7."
    url: "https://www.fbiic.gov/public/2010/sep/ICSA__Primary_Stuxnet_Indicators.pdf#page=2"
---
## Cuando una orden digital mueve una máquina

En una instalación industrial, un ordenador puede enviar instrucciones a un controlador, un equipo que gobierna máquinas físicas. Stuxnet se interponía en ese intercambio en instalaciones con software Siemens STEP 7. El análisis técnico documentó que podía alterar los programas de ciertos controladores y ocultar los cambios a quien consultaba el sistema. <a class="citation" href="#fuente-symantec" aria-label="Referencia 1: Symantec Security Response">1</a>

## Tecnología en un conflicto geopolítico

La investigación vinculó la operación con las centrifugadoras para enriquecer uranio en Natanz, Irán. En ese contexto, manipular maquinaria podía interferir en una instalación estratégica mediante software. El caso dio visibilidad a un problema para la industria: el personal necesita confiar tanto en las órdenes que llegan a las máquinas como en la información que vuelve a la pantalla. <a class="citation" href="#fuente-natanz" aria-label="Referencia 2: Institute for Science and International Security">2</a>

## La muestra expuesta

La muestra expuesta es una biblioteca de Windows que se interponía entre el software STEP 7 y el controlador industrial. <a class="citation" href="#fuente-ics-cert" aria-label="Referencia 3: ICS-CERT">3</a> <a class="citation" href="#fuente-symantec" aria-label="Referencia 1: Symantec Security Response">1</a>
