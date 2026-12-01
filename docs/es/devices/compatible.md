# Equipos compatibles

OpenGPS reconoce más de 500 modelos de equipos GPS, agrupados en nueve familias. Una familia reúne a los equipos que hablan el mismo protocolo y se conectan al mismo puerto de la plataforma. La lista de modelos sale de la de equipos compatibles de Traccar, el receptor que usa la plataforma para hablar con los equipos.

## Las familias

| Familia | Ejemplos | Puerto | Se identifica con |
| --- | --- | --- | --- |
| Teltonika serie FM | FMC920, FMC130, FMC150, FMC003, FMC650, FMB920 | 5027 | IMEI |
| Concox, Jimi y compatibles GT06 | GT06N, VL103M, VL802, WeTrack2 | 5023 | IMEI |
| SinoTrack, MiCODUS y compatibles H02 | ST-901, ST-906, MV720 | 5013 | El ID de 10 dígitos de su etiqueta |
| Coban TK103 y GPS303 | TK103A, TK103B, GPS303F, GPS303G | 5001 | IMEI |
| TK103 genérico y clones | TK103 de otros fabricantes, Xexun | 5002 | ID |
| Equipos con protocolo JT808 | Jimi VL502 y otros equipos chinos con JT/T 808 | 5015 | El ID del terminal |
| Queclink series GV y GL | GV58LAU, GV310LAU, GL300 | 5004 | IMEI |
| Suntech serie ST | ST8310U, ST4315U, ST310U | 5011 | ID |
| Ruptela Eco y Pro | Eco5, Eco5 Lite, Pro5 | 5046 | IMEI |

Además de los ejemplos, cada familia tiene sus modelos conocidos: por ejemplo, más de 100 de Concox, Jimi y otras marcas compatibles con GT06, y unos 100 de Queclink.

## Saber si tu equipo sirve

Al [agregar un GPS](../getting-started/first-gps.md), busca su marca o su modelo en «Marca o modelo de tu GPS». Si aparece, sirve.

- **Si aparece la marca, pero no el modelo,** elige «otro modelo» de esa marca: los equipos de una misma marca suelen hablar el mismo protocolo.
- **Si no sabes de qué familia es,** busca en su manual el protocolo (como GT06, H02 o JT808) o los comandos con los que se configura, y compáralos con [los de cada familia](./setup.md).
- **Si eliges una familia y el equipo no reporta,** puede que sea de otra. Por ejemplo, un TK103 que no aparece suele ser de la familia Coban.
- **Si tu equipo no es de ninguna de estas familias,** la plataforma todavía no lo recibe.

## Lo que envía cada equipo

Todos envían su posición y su velocidad. Lo demás depende del equipo: el estado del motor, las baterías, la señal, el botón de pánico, el bloqueo a distancia, la llave del conductor, los datos del motor (OBD o CAN) o un sensor de combustible solo aparecen si el equipo los tiene y los envía. Los módulos que los usan, como [Diagnóstico](../modules/diagnostics.md) o [Combustible](../modules/fuel.md), dicen qué hace falta.
