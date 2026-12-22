# Los ajustes

Los ajustes de la plataforma están en «Administración», en el grupo «Sistema», y luego en «Ajustes». Lo que guardes se usa en el momento. «Restablecer» devuelve a sus valores de fábrica los ajustes generales, o, aparte, las contraseñas.

El servidor de correo y los demás canales de aviso no están aquí: tienen su propia pantalla, «Canales de aviso».

## La plataforma

- **Nombre de la plataforma:** sale en la web, la app, los correos, los avisos y las passkeys que se creen desde ahora. De fábrica es el de la variable `APP_NAME`, `OpenGPS`.

## Registro y cuentas nuevas

| Ajuste | De fábrica | Qué hace |
| --- | --- | --- |
| Registro abierto | Encendido | Cualquiera puede crear una cuenta. Apagado, solo se registra quien recibió una invitación. |
| Cuotas de las cuentas nuevas | Sin límite | Cuántos vehículos y usuarios puede tener cada cuenta que se cree a partir de ahora. Las que ya existen no cambian. |
| Módulos de las cuentas nuevas | Ninguno | Los módulos con que nace cada cuenta. Después se cambian cuenta por cuenta, en [Las cuentas](./accounts.md). |

## Idioma

- **Idioma por defecto,** de fábrica español: el de quien todavía no eligió el suyo, y el de los correos y avisos que van a direcciones escritas a mano y los de la propia plataforma.

## Mapa y direcciones

| Ajuste | De fábrica | Qué hace |
| --- | --- | --- |
| Estilo del mapa | OpenFreeMap | La dirección del estilo de mapa que usan la web y las apps. |
| Servicio de direcciones | El público de OpenStreetMap | Convierte coordenadas en una dirección aproximada. Otro servicio debe ser compatible con Nominatim y terminar en `/reverse`. Vacío lo apaga. |
| Identificación ante el servicio | Automática | Cómo se presenta la plataforma al pedir direcciones: de fábrica, su nombre y su dirección. El servicio público de OpenStreetMap pide que diga quién es. |
| Espera entre consultas | 1100 ms | El servicio público de OpenStreetMap admite una consulta por segundo. |
| Servicio de rutas | El público de OSRM | Traza por calles las rutas del [simulador](../install/after.md#probar-sin-equipos). Otro servicio debe hablar la API de OSRM. Vacío lo apaga, y las rutas se trazan con líneas rectas. |

## Equipos y datos

| Ajuste | De fábrica | Qué hace |
| --- | --- | --- |
| Plazo para el primer reporte | 60 minutos | Lo que tiene un GPS recién agregado para enviar su primer reporte. Si no llega, su identificador queda libre. |
| GPS esperando su primer reporte | 20 | Cuántos puede tener una cuenta a la vez. |
| Historial de posiciones | Sin límite | Días de recorridos que se conservan; con un plazo, al menos 30. Lo que pase del plazo se borra en todas las cuentas y no se puede recuperar, por eso acortarlo pide confirmación. |
| Memoria del receptor de equipos | 14 días | Lo que el receptor guarda de sus propias copias de las posiciones. No afecta al historial. |
| Tamaño máximo de un archivo | 8 MB | Para lo que suben los usuarios, como las evidencias de un incidente. Hasta 50 MB. |

## Avisos de operación

| Ajuste | De fábrica | Qué hace |
| --- | --- | --- |
| Correo de avisos | Ninguno | Recibe los problemas de la plataforma, como el disco casi lleno o una copia que falla, mientras no haya avisos del sistema. |
| Aviso de disco | 70 % | El porcentaje de disco usado desde el que se avisa. |
| Correos de alerta por hora | 40 | El tope de correos de alerta que una misma cuenta puede generar en una hora. Protege los buzones ante una alerta mal ajustada. |

## Datos legales

El titular, su país y un correo de contacto salen en los términos de uso y en la política de privacidad. El correo sale también en la página de ayuda, `/support`, que se abre sin cuenta: es donde te escribirán para pedir soporte. De fábrica están vacíos, y los textos los nombran de forma general. El país define la ley que aplica a los términos.

## Apps móviles

Los enlaces de la app en la App Store y en Google Play. Sus botones aparecen al entrar y al crear una cuenta; sin enlace, dicen «Próximamente». De fábrica, Google Play lleva a la app oficial, y la App Store está vacía.

## Contraseñas

| Ajuste | De fábrica | Qué hace |
| --- | --- | --- |
| Longitud mínima | 8 caracteres | Entre 6 y 64. |
| Qué debe llevar | Nada más | Un número, un símbolo, una minúscula o una mayúscula. La página de registro le explica a cada persona lo que falta. |

Vale para las contraseñas que se creen o se cambien desde ahora: las que ya existen siguen sirviendo.
