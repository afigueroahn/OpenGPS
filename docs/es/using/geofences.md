# Las geocercas

Una geocerca es un lugar que marcas en el mapa: un patio, un cliente, una zona que no se debe pisar o una ruta. La plataforma anota cada vez que un vehículo entra o sale, y avisa cuando algo se sale de lo previsto.

Ábrelas desde la lista, en «Geocercas». Las crean y las cambian el dueño de la cuenta, los administradores, los operadores y los roles propios que tengan ese permiso.

## Dibujar una geocerca

1. Toca «Nueva».
2. Elige la forma y márcala en el mapa:
   - **Círculo:** toca el mapa para poner el centro, y arrastra el punto cuadrado para cambiar el radio.
   - **Zona:** toca el mapa en cada esquina. Puedes arrastrar los puntos para ajustarla.
   - **Ruta:** toca el mapa punto por punto a lo largo del camino, y elige el ancho. El ancho es el margen total: la mitad a cada lado de la línea.

   «Quitar el último» y «Borrar trazo» corrigen el dibujo.
3. Ponle un nombre.
4. En un círculo o una zona, elige qué hace (abajo).
5. Si hace falta, ajusta la permanencia, el horario y los vehículos.
6. Toca «Crear geocerca».

## Qué hace

| Tipo | Color | Qué hace |
| --- | --- | --- |
| Zona de paso | azul | Anota cada entrada y cada salida. |
| Zona prohibida | rojo | Avisa cuando un vehículo entra. |
| Zona autorizada | verde | Avisa cuando un vehículo sale. |
| Ruta | violeta | Avisa cuando un vehículo se sale de la ruta, y anota cuando vuelve. |

Para contar que salió, el vehículo tiene que alejarse 15 metros del borde. Así, la imprecisión del GPS no lo hace entrar y salir cuando está justo en la orilla.

## Permanencia

Es opcional. La geocerca avisa si un vehículo se queda menos de cierto tiempo, o más. Sirve, por ejemplo, para saber si una entrega fue demasiado corta o si un vehículo lleva horas en un cliente.

## Cuándo vale

- **Siempre**, que es lo de fábrica.
- **En un horario:** elige los días y las horas, en la zona horaria que muestra la página. Si la hora final es anterior a la inicial, el tramo termina al día siguiente.

Fuera del horario, la geocerca solo anota las entradas y salidas, sin avisar. Si el horario empieza con un vehículo dentro de una zona prohibida, o fuera de su zona autorizada, avisa en ese momento.

## A qué vehículos aplica

De fábrica, a todos los vehículos de la cuenta. También puedes elegir grupos, o vehículos uno por uno.

## Verlas y cambiarlas

- Cada geocerca dice cuántos vehículos hay dentro en este momento.
- «Ver entradas, salidas y avisos» muestra sus eventos.
- Con «Geocerca encendida» la apagas sin borrarla.
- «Eliminar geocerca» la borra y deja de avisar. Los eventos que ya anotó se conservan.

## Que el aviso llegue fuera de la plataforma

Los avisos de las geocercas aparecen en la plataforma, como los de [las alertas](./alerts.md). Para que también lleguen por correo, SMS u otro sistema, crea [un aviso](./notifications.md).

Si quieres que un aviso mande solo lo de ciertas geocercas, vehículos u horas, crea la alerta «Avisos de geocercas» y elígela en el aviso.
