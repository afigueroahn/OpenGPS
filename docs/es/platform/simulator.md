# El simulador y los registros

El simulador sirve para probar la plataforma sin tener equipos, y «Registros y métricas» muestra cómo está y qué se hizo desde la consola. Los dos están en «Administración», en el grupo «Sistema».

## El simulador

Cada equipo simulado se conecta al receptor igual que un GPS real y recorre una ruta. Por ahora habla Teltonika y SinoTrack / MiCODUS.

1. **Crea una ruta,** en la pestaña «Rutas»: busca una dirección o toca el mapa para marcar por dónde pasa, al menos dos puntos. El trazo va por calles, a la velocidad de cada una, con el servicio de rutas de [Los ajustes](./settings.md#mapa-y-direcciones), o en líneas rectas.
2. **Crea el equipo simulado,** en «Equipos simulados»:
   - un nombre, la marca y su identificador, que «Generar» crea por ti;
   - a dónde se conecta: de fábrica, la dirección de esta plataforma y el puerto de la marca;
   - cada cuántos segundos reporta (de 1 a 3600), la ruta y la velocidad (de 5 a 200 km/h);
   - qué hace al terminar la ruta: dar otra vuelta, regresar por donde vino o quedarse estacionado, y cuánto tiempo queda en ralentí y apagado al final. Con 180 segundos apagado o más, cada vuelta queda como un viaje con su parada.
3. **Agrégalo a una cuenta** con [«Agregar GPS»](../getting-started/first-gps.md), con el mismo identificador y la misma marca.
4. **Inícialo** y míralo moverse en el mapa.

### Lo que pasa en el camino

En «Opciones de la ruta» agregas lo que le pasa al vehículo en el camino de ida, en un kilómetro de la ruta, para probar cómo responde la plataforma: paradas, cargas y descargas de combustible, excesos de velocidad, el arranque desactivado, un remolque, alarmas del equipo (pánico, corte de energía, remolque, inhibidor, acelerones, frenazos y giros bruscos), una pérdida de señal, un cambio de conductor o códigos de falla.

Hay escenarios listos: un viaje con paradas, un robo (corte de energía, remolque e inhibidor), carga y robo de combustible, exceso de velocidad y pérdida de señal. Lo que la marca elegida no transporta se deja fuera.

## Registros y métricas

- **Las cifras de la plataforma ahora mismo,** como en [Las cuentas](./accounts.md#el-resumen).
- **La actividad de la administración:** quién hizo qué desde la consola, como [la actividad de una cuenta](../account/activity.md).
- **Los envíos de la plataforma:** los últimos mensajes de los avisos del sistema y de las pruebas de los canales, a dónde fue cada uno y cómo terminó.
