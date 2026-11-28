# Anexo F — Manual de usuario de Mbaapohara

Mbaapohara es una plataforma web donde las personas cuentan, de forma anónima, cómo se cumplen sus derechos en una
empresa o un local de Paraguay, y donde cualquiera puede consultar esas experiencias antes de aceptar un trabajo.

- **Dirección:** `https://mbaapohara-frontend.vercel.app`. Funciona en el celular y en la computadora. La primera vez
  que se abre después de un rato sin uso puede tardar cerca de un minuto en cargar los datos, porque el servidor
  gratuito se suspende tras 15 minutos de inactividad.
- **Capturas:** se tomaron el 26/11/2026 sobre una copia local del sistema con **datos ficticios**. Las empresas, las
  personas, los correos y los textos son inventados. Las de celular tienen 390 píxeles de ancho y las de computadora,
  1.440.
- **Roles:** cualquier persona puede consultar sin cuenta (sección F.1). Para escribir una reseña hace falta una cuenta
  (sección F.2). La administración la hace una sola persona, que también modera (sección F.3).

---

## F.1. Consultar sin cuenta

### F.1.1. Inicio

La página de inicio arma una frase con dos listas: el rubro y la ciudad. Al elegir y tocar **Ver experiencias**, se
abre el directorio con esos filtros. A la derecha (abajo en el celular) se ve un ejemplo de reseña y las dos garantías
de la plataforma: no se muestra el nombre ni la fecha exacta, y cada reseña se revisa antes de publicarse.

![Figura F.1](capturas/01-inicio-escritorio.png)

*Figura F.1: Página de inicio con el buscador en forma de frase. Fuente: Elaboración propia.*

### F.1.2. Directorio de empresas

En **Empresas** se buscan empresas por nombre, por el nombre de un local o por el rubro, sin importar tildes ni
mayúsculas. La frase de arriba filtra por **rubro**, **lugar** (departamento o ciudad) y **con o sin reseñas**, y las
tarjetas permiten elegir un grupo de rubros de un toque. Cada opción muestra cuántas empresas quedarían al elegirla.
La lista se puede ordenar por nombre, por cantidad de reseñas o por calificación. Cada empresa muestra su calificación
promedio, la cantidad de reseñas y el porcentaje de «Sí» del primer tema, si tiene 3 reseñas o más.

![Figura F.2](capturas/02-directorio-escritorio.png)

*Figura F.2: Directorio de empresas con filtros por rubro, lugar y reseñas. Fuente: Elaboración propia.*

### F.1.3. Perfil de una empresa

El perfil reúne lo que contaron quienes trabajan o trabajaron en la empresa:

1. **Calificación:** promedio de 1 a 5 estrellas y distribución de las calificaciones.
2. **Cómo cumple sus derechos:** el porcentaje de «Sí» en cada tema, sin contar las respuestas «No sé o no aplica».
   Un tema aparece desde 3 reseñas que lo respondieron.
3. **Reseñas:** la frase «Reseñas de *todos los locales* sobre *cualquier cargo*» y los botones **Contrato**,
   **Modalidad** y **Situación** filtran la lista. Cada opción muestra cuántas reseñas tiene. Las reseñas se ordenan por
   las más recientes, las mejores o las peores.

Cada reseña muestra la calificación, el cargo, el local, el último año (si la persona ya no trabaja ahí), el mes de
publicación, «Lo bueno» y «A mejorar». **Ver detalle** despliega la respuesta a cada criterio. Debajo están los enlaces
**Reportar** (con cuenta) y **¿Sos de la empresa? Pedí una revisión** (sección F.1.6). El nombre de quien escribió no
aparece nunca.

![Figura F.3](capturas/03-perfil-empresa-celular.png)

*Figura F.3: Perfil de una empresa en el celular: calificación, cumplimiento por tema y reseñas filtrables. Fuente:
Elaboración propia.*

Con 1 o 2 reseñas el perfil muestra el promedio y cuántas faltan para ver los temas. Así, una o dos opiniones no se
presentan como la regla.

![Figura F.4](capturas/04-perfil-pocas-resenas-celular.png)

*Figura F.4: Perfil de una empresa con menos de 3 reseñas. Fuente: Elaboración propia.*

### F.1.4. Indicadores

**Indicadores** muestra cómo se cumplen los derechos en todas las reseñas publicadas. La frase de arriba filtra por
**rubro** y por **lugar** del local reseñado. Arriba se ven la cantidad de reseñas, las empresas con reseñas y la
calificación general. Cada tema tiene una barra con Sí, En parte y No, el porcentaje de «Sí» y los números de cada
parte. **Ver los criterios** abre el detalle de cada pregunta. Un valor aparece desde 3 reseñas que respondieron algo
distinto de «No sé». Por debajo no se muestran ni los conteos, para que no se pueda deducir qué contestó una persona.

![Figura F.5](capturas/05-panel-escritorio.png)

*Figura F.5: Panel de indicadores por tema, con filtros por rubro y lugar. Fuente: Elaboración propia.*

### F.1.5. Páginas informativas

- **Cómo moderamos:** explica las etapas de la revisión (reglas, modelo de lenguaje y revisión humana) y qué se publica
  y qué no.
- **Privacidad:** qué datos se guardan, dónde están alojados, cuánto tiempo y cómo ejercer los derechos.
- **Términos de uso:** las 7 reglas para publicar.
- **Responsabilidad por las reseñas:** quién responde por lo publicado y cómo pedir una revisión.

Se llega a todas desde el pie de página.

![Figura F.6](capturas/06-como-moderamos-celular.png)

*Figura F.6: Página «Cómo moderamos». Fuente: Elaboración propia.*

![Figura F.7](capturas/08-terminos-celular.png)

*Figura F.7: Términos de uso con las reglas de publicación. Fuente: Elaboración propia.*

### F.1.6. Pedir la revisión de una reseña (empresas)

Las empresas no tienen cuenta. Desde una reseña, **¿Sos de la empresa? Pedí una revisión** abre un formulario con la
reseña a revisar. Desde el perfil, **Pedir una corrección** abre el mismo formulario para corregir los datos de la
empresa. Se completan el nombre, un correo para la respuesta y el motivo (de 20 a 2.000 caracteres), y se acepta la
política de privacidad. El pedido se evalúa con las mismas reglas de moderación: **una reseña nunca se retira por ser
negativa**. Se admiten 3 envíos por hora desde una misma conexión.

![Figura F.8](capturas/11-solicitud-empresa-celular.png)

*Figura F.8: Formulario de solicitud de una empresa para revisar una reseña. Fuente: Elaboración propia.*

---

## F.2. Escribir y gestionar reseñas (trabajador)

### F.2.1. Crear una cuenta e ingresar

En **Ingresar → Creá tu cuenta** se pide solo un correo y una contraseña. La contraseña necesita al menos 8 caracteres,
una mayúscula, una minúscula, un número y un símbolo, y la lista se tilda a medida que se cumple. Hay que marcar
**Tengo 18 años o más** y aceptar los términos y la política de privacidad. Al crear la cuenta se ingresa
automáticamente. Después se ingresa con el correo y la contraseña. Después de 5 intentos fallidos en un minuto, hay que
esperar.

![Figura F.9](capturas/09-registro-escritorio.png)

*Figura F.9: Registro con los requisitos de la contraseña y las dos declaraciones. Fuente: Elaboración propia.*

![Figura F.10](capturas/10-ingresar-celular.png)

*Figura F.10: Pantalla para ingresar. Fuente: Elaboración propia.*

### F.2.2. Escribir una reseña

**Escribí tu reseña** abre un asistente de cuatro pasos. A la izquierda (arriba en el celular) se ve el avance y a la
derecha, la **vista previa** de cómo se va a publicar. Lo que se completa se guarda en el dispositivo: con **Guardar y
salir** se puede seguir otro día, y al volver aparece «Retomamos la reseña que dejaste sin terminar».

**Paso 1. Empresa y local.** Se busca la empresa y se elige el local.

![Figura F.11](capturas/12-publicar-escritorio.png)

*Figura F.11: Paso 1 del asistente: elegir la empresa y el local. Fuente: Elaboración propia.*

Si la empresa no aparece, **¿No está la empresa? Proponela** abre un formulario con el nombre comercial, el rubro y
el primer local (nombre, departamento, ciudad y una referencia opcional); el nombre que se buscó ya viene escrito. Si
la empresa está pero falta el local, con la empresa elegida aparece **¿No está tu local? Proponelo**, que pide solo
los datos del local. Lo propuesto queda **pendiente**: no aparece en el directorio ni en el asistente hasta que la
administración lo aprueba (F.3.4). Si ya existe una empresa con ese nombre, o un local con ese nombre en la empresa,
se avisa y no se envía. **Volver a tu reseña** regresa al asistente sin perder el borrador.

![Figura F.12](capturas/12e-proponer-empresa-escritorio.png)

*Figura F.12: Propuesta de una empresa nueva con su primer local. Fuente: Elaboración propia.*

**Paso 2. Tu trabajo.** Cargo (de la lista o escrito a mano; uno nuevo se muestra como «Otro cargo» hasta que se
aprueba), si se sigue trabajando ahí o no (en ese caso, solo el último año), tipo de contrato y modalidad.

![Figura F.13](capturas/12b-publicar-paso2-celular.png)

*Figura F.13: Paso 2: cargo, situación, tipo de contrato y modalidad. Fuente: Elaboración propia.*

**Paso 3. Tus derechos.** Una pregunta por vez, agrupadas en tres temas: contratación, formalidad y pagos; jornada,
descansos y licencias; y seguridad, trato y ambiente laboral. Cada una se responde con **Sí**, **En parte**, **No** o
**No sé o no aplica**, y al elegir se pasa sola a la siguiente. Las respondidas se pueden cambiar con **Cambiar**.

![Figura F.14](capturas/12c-publicar-paso3-escritorio.png)

*Figura F.14: Paso 3: preguntas sobre el cumplimiento de derechos, con la vista previa. Fuente: Elaboración propia.*

**Paso 4. Tu opinión.** Calificación general de 1 a 5 estrellas y dos textos, **Lo bueno** y **A mejorar**, de 50 a
1.000 caracteres cada uno. Para que se publique sin demora, no hay que escribir nombres de personas, teléfonos ni
correos. Se aceptan las reglas de publicación y se toca **Enviar reseña**.

![Figura F.15](capturas/12d-publicar-paso4-escritorio.png)

*Figura F.15: Paso 4: calificación y textos antes de enviar. Fuente: Elaboración propia.*

Al enviar, la reseña pasa por la moderación y puede terminar de tres formas:

| Resultado | Qué significa | Qué hacer |
| --- | --- | --- |
| **Publicada** | Ya se ve en el perfil de la empresa | Nada |
| **Necesita un cambio** | Incumple una regla (por ejemplo, tiene un teléfono) | Leer el motivo en «Mis reseñas», corregir y reenviar |
| **En revisión** | Una persona de la administración la va a revisar | Esperar; el estado se ve en «Mis reseñas» |

### F.2.3. Mis reseñas

**Mis reseñas** lista las reseñas propias, con pestañas por estado. Las que necesitan un cambio van arriba, con el
motivo («Qué corregir») y el botón **Corregir la reseña**. Una publicada se puede **Ver**, **Editar** o **Borrar**. Si se
edita, la versión anterior sigue visible hasta que se publique la nueva. Una en revisión no se puede editar hasta que
se decida. Borrar pide confirmación.

![Figura F.16](capturas/13-mis-resenas-escritorio.png)

*Figura F.16: «Mis reseñas» con una reseña publicada, una en revisión y otra que necesita un cambio. Fuente:
Elaboración propia.*

### F.2.4. Reportar una reseña

En el perfil de una empresa, **Reportar** permite avisar que una reseña incumple una regla (datos personales, persona
identificable, acusación, insulto, publicidad, fuera de tema u otro motivo con un comentario). Cada cuenta reporta una
reseña una sola vez y no puede reportar las propias. La reseña sigue visible mientras la administración decide.

### F.2.5. Mi cuenta

**Mi cuenta** muestra todo lo que se guarda de la persona: el correo y las fechas de creación y de aceptación de los
términos. **Descargar mis datos** baja un archivo con la cuenta, todas las reseñas y los reportes. **Eliminar mi
cuenta** pide la contraseña y borra la cuenta junto con todas sus reseñas, de forma definitiva.

![Figura F.17](capturas/14-mi-cuenta-celular.png)

*Figura F.17: «Mi cuenta»: datos guardados, descarga y eliminación. Fuente: Elaboración propia.*

---

## F.3. Administración

La administración está en `/admin` y solo la ve una cuenta con rol de administrador. Arriba están las secciones, cada
una con la cantidad de pendientes: **Moderación**, **Reportes**, **Solicitudes**, **Empresas**, **Cargos** y
**Criterios**. En ninguna pantalla se muestra quién escribió una reseña ni quién la reportó.

### F.3.1. Moderación (revisión humana)

A la izquierda está la cola de reseñas en revisión, de la más antigua a la más nueva, con el tiempo de espera. Al
elegir una se ven:
- los datos de la reseña;
- **Por qué está en revisión**: la categoría, la regla que se activó y la confianza del modelo, con **Ver todas las
  confianzas** para el detalle;
- los dos textos.

**Publicar** la hace visible. **Pedir un cambio…** la rechaza: se elige la categoría y se escribe un motivo de 10 a
500 caracteres, que la persona lee en «Mis reseñas» para corregirla. El objetivo interno es resolver cada caso en 48
horas.

![Figura F.18](capturas/15-admin-moderacion-escritorio.png)

*Figura F.18: Cola de revisión humana: motivo, confianza del modelo y texto, sin el autor. Fuente: Elaboración propia.*

### F.3.2. Reportes

Los reportes se agrupan por reseña, con la cantidad y los motivos. **Mantener** cierra los reportes y la reseña sigue
publicada. **Retirar…** la oculta con un motivo: la persona lo ve en «Mis reseñas» y puede corregirla. Se decide con
las reglas de moderación, nunca porque la reseña sea negativa.

![Figura F.19](capturas/16-admin-reportes-escritorio.png)

*Figura F.19: Reportes agrupados por reseña. Fuente: Elaboración propia.*

### F.3.3. Solicitudes de empresas

Muestra los pedidos del formulario público con la reseña afectada. Se responde por correo y después se registra la
respuesta con **Responder…**: al registrarla se borran el nombre y el correo de quien escribió, y queda la respuesta.
Si la reseña incumple las reglas, **Retirar la reseña…** la oculta.

![Figura F.20](capturas/17-admin-solicitudes-escritorio.png)

*Figura F.20: Solicitudes de empresas pendientes. Fuente: Elaboración propia.*

### F.3.4. Empresas y locales

Las pestañas separan las empresas **pendientes**, **aprobadas** y **rechazadas** y los **locales pendientes**. Las
empresas y los locales que una persona propone desde el paso 1 del asistente (F.2.2) quedan pendientes: **Aprobar** los publica y
**Rechazar** los deja fuera, con confirmación. **Nueva
empresa** da de alta una empresa con su primer local, ya aprobada. Desde una empresa aprobada se edita el nombre y el
rubro y se gestionan sus locales. Una empresa con locales no se puede eliminar.

![Figura F.21](capturas/18-admin-empresas-escritorio.png)

*Figura F.21: Empresas pendientes de aprobación. Fuente: Elaboración propia.*

![Figura F.22](capturas/21-admin-empresa-nueva-escritorio.png)

*Figura F.22: Alta de una empresa con su primer local. Fuente: Elaboración propia.*

### F.3.5. Cargos

Lista los cargos de la lista y los propuestos desde las reseñas. Un propuesto se **aprueba** (pasa a la lista y la
reseña muestra el cargo) o se **rechaza** (la reseña sigue mostrando «Otro cargo»). También se agregan y eliminan
cargos, con confirmación.

![Figura F.23](capturas/19-admin-cargos-escritorio.png)

*Figura F.23: Cargos, con un cargo propuesto pendiente. Fuente: Elaboración propia.*

### F.3.6. Criterios

Los criterios son las preguntas del paso 3, agrupados por categoría. Se pueden crear categorías y criterios, cambiar el
texto (si ya tiene respuestas, pide confirmación) y el orden con las flechas, y activarlos o desactivarlos con el
interruptor. Un criterio no se borra: desactivado deja de pedirse y de mostrarse, y sus respuestas se conservan. El
código (por ejemplo, CP01) no se puede cambiar.

![Figura F.24](capturas/20-admin-criterios-escritorio.png)

*Figura F.24: Administración de criterios por categoría. Fuente: Elaboración propia.*

---

## F.4. Cómo se regeneran las capturas

Con la base local de desarrollo, sin usar producción:

```bash
bash docs/manual/scripts/preparar-base.sh        # borra la base local, migra, carga criterios y el administrador
# en el backend: TRUST_PROXY_HOPS=1 node dist/main   ·   en el frontend: npm start
node docs/manual/scripts/cargar-datos.mjs        # 14 empresas ficticias, 16 personas y unas 60 reseñas
NODE_PATH=<carpeta con puppeteer-core>/node_modules node docs/manual/scripts/capturar.cjs
```

La carga pasa por la moderación real, con un costo de unos USD 0,01 por corrida. Las capturas que no se usan en este
anexo (las versiones en el otro tamaño y la página de privacidad) quedan en `capturas/` por si hacen falta.
