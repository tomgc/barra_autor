# Errores del asistente, sesión 3

Se consolida en la sección 15 del traspaso v03 (SETTINGS §2.2.15).

| momento | disparador | que_paso | regla_violada | causa_raiz | salvaguarda_presente | patron | gatillo_observable | intentos_previos | costo |
|---|---|---|---|---|---|---|---|---|---|
| Sesiones 1 y 2, commits hechos desde la VM (registrado en la sesión 3) | usuario lo corrigió | 18 commits llevaron las líneas `Co-Authored-By` y `Claude-Session` (el aviso inicial contaba 6; la sonda del kit del 2026-11-04 midió 18) | POLITICA §6 y SETTINGS §4.7.3 punto 5 (hoy SETTINGS §1.2.6): sin atribución a la herramienta | Se siguió la instrucción por defecto del entorno, que pide esas líneas, sin contrastarla con la regla del proyecto | POLITICA, SETTINGS | PAT-07, instrucción del entorno por encima de la regla leída | restriccion-no-propagada: mensaje de commit con una línea que cumple el patrón canónico de atribución | 0 | historial reescrito y publicado con push forzado; hashes citados en documentos sin validez |
