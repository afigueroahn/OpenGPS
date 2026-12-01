# Configurar el equipo

Al [agregar un GPS](../getting-started/first-gps.md), el asistente muestra los pasos de su familia con el servidor de tu plataforma ya puesto. Aquí están los mismos pasos, para tenerlos a mano o revisarlos antes de comprar un equipo.

En los comandos:

- **SERVIDOR** e **IP** son la dirección del servidor de tu plataforma, por nombre o por IP, como la muestra el asistente.
- **TU_APN**, **USUARIO** y **CLAVE** son los datos móviles de tu operador.
- Los SMS se envían al número de la SIM que está en el equipo.

Los comandos son los habituales de cada familia. Si tu modelo usa otros, busca en su manual cómo cambiar el servidor y el puerto.

## Para todos

1. **Prepara la SIM:** con datos móviles activos y sin PIN. Ten a mano el APN de tu operador.
2. **Configura el equipo** con los pasos de su familia (abajo).
3. **Enciéndelo:** conéctalo a la corriente del vehículo y déjalo a cielo abierto unos minutos. Cuando envíe su primera posición, lo verás en el mapa.

## Teltonika serie FM

Puerto 5027. Se identifica con su IMEI.

- **APN:** con Teltonika Configurator (USB o Bluetooth), o con este SMS. El SMS empieza con dos espacios cuando el equipo no tiene usuario ni contraseña de SMS.

  ```
    setparam 2001:TU_APN;2002:USUARIO;2003:CLAVE
  ```

- **Servidor:** dominio SERVIDOR, puerto 5027, protocolo TCP. Por SMS:

  ```
    setparam 2004:SERVIDOR;2005:5027;2006:0
  ```

## Concox, Jimi y compatibles GT06

Puerto 5023. Se identifica con su IMEI.

- **APN:**

  ```
  APN,TU_APN#
  ```

- **Servidor:** el 1 indica que el servidor va por nombre.

  ```
  SERVER,1,SERVIDOR,5023,0#
  ```

  Con IP sería `SERVER,0,IP,5023,0#`.

## SinoTrack, MiCODUS y compatibles H02

Puerto 5013. Se identifica con el ID de 10 dígitos de su etiqueta, no con el IMEI.

- **APN:** 0000 es la clave de fábrica.

  ```
  8030000 TU_APN
  ```

- **Servidor:** en SinoTrack, `8040000 IP 5013`. En MiCODUS, `adminip123456 IP 5013`.

## Coban TK103 y GPS303

Puerto 5001. Se identifica con su IMEI. 123456 es la clave de fábrica.

- **APN:** `apn123456 TU_APN`
- **Servidor:** `adminip123456 IP 5001`
- **Envío por datos:** `gprs123456`

## TK103 genérico y clones

Puerto 5002. Se identifica con su ID. 123456 es la clave de fábrica.

- **APN:** `apn123456 TU_APN`
- **Servidor:** `adminip123456 IP 5002`

Si el equipo no aparece en unos minutos, es de la familia Coban: agrégalo con esa familia.

## Equipos con protocolo JT808

Puerto 5015. Se identifica con el ID del terminal.

- **Servidor:** SERVIDOR (o IP), puerto 5015, TCP. En los equipos Jimi se hace con `SERVER,1,SERVIDOR,5015,0#`; en otras marcas, consulta su manual.
- **Identificador:** usa el número de terminal que reporta el equipo, normalmente de 12 dígitos. Si no conecta con el IMEI, prueba con ese número.

## Queclink series GV y GL

Puerto 5004. Se identifica con su IMEI.

- **Servidor:** con Manage Tool de Queclink, el modo de reporte TCP, el servidor principal SERVIDOR (o IP), el puerto 5004 y el APN de tu operador.

## Suntech serie ST

Puerto 5011. Se identifica con su ID.

- **Servidor:** con SyncTrak de Suntech, en los parámetros de red, el servidor SERVIDOR (o IP), el puerto 5011, TCP y el APN de tu operador.
- **Identificador:** el ID del equipo que muestra SyncTrak o su etiqueta.

## Ruptela Eco y Pro

Puerto 5046. Se identifica con su IMEI.

- **Servidor:** con Device Center de Ruptela, en la conexión, el servidor SERVIDOR (o IP), el puerto 5046, el protocolo TCP y el APN de tu operador.

## Si no reporta

Revisa que la SIM tenga datos y que el equipo tenga el servidor y el puerto correctos. El plazo para el primer reporte, y qué pasa si vence, está en [Agregar el primer GPS](../getting-started/first-gps.md#si-no-reporta).
