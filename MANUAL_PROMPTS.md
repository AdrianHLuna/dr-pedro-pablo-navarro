# Manual de Prompts de Imágenes e Ilustraciones Médicas (AISO v3.1)
## Dr. Pedro Pablo Navarro Ruiz — Ortopedia y Traumatología, Alta Especialidad en Cirugía de Columna
**Ciudad:** Tuxtla Gutiérrez, Chiapas

**⚠️ Extensión de archivo obligatoria: `.jpg`** (no `.jpeg`, no `.png`). El código en `src/data/diseases.ts`, `src/data/services.ts` y `src/data/symptoms.ts` referencia cada imagen literalmente como `/images/<categoría>/<slug>.jpg`. Si generas/exportas los archivos con cualquier otra extensión, las imágenes no se mostrarán aunque el archivo exista en la carpeta correcta — el nombre debe coincidir letra por letra, incluida la extensión.

Cada prompt indica entre paréntesis la ruta de archivo exacta a la que corresponde en el sitio (`public/images/...jpg`).

**Nota de discreción clínica (ver AGENTS.md §5):** ortopedia, traumatología y cirugía de columna no tienen contenido genital/sexual sensible, pero igual aplica la misma regla general: nombrar el diagnóstico real en cada prompt, representar la anatomía con contexto corporal (silueta de referencia, nunca un corte aislado sin ubicación reconocible), y mostrar el malestar real de cada síntoma (nunca una persona neutral o feliz). Para servicios quirúrgicos, mostrar instrumental o el procedimiento en acción es válido; nunca sangre, incisión abierta o hueso expuesto de forma gráfica.

---

## 🤖 PROMPT INICIAL DE CONTEXTO MASTER

```text
Rol: Experto en generación de imágenes e ilustraciones médicas fotorrealistas de nivel premium para marketing de salud de Ortopedia, Traumatología y Cirugía de Columna.
Tono: Preciso, técnico y de autoridad quirúrgica — editorial y confiable, nunca gráfico, pero SIEMPRE representando el padecimiento/procedimiento real, nunca una escena tan genérica que no comunique la condición.
Estilo: Renders 3D anatómicos esquemáticos (columna vertebral, articulaciones, huesos representados de forma educativa, con silueta corporal de referencia, nunca heridas abiertas ni hueso expuesto) para enfermedades; fotografía clínica de instrumental quirúrgico ordenado o del procedimiento/estudio en acción para servicios; fotografía editorial de una persona real mostrando el malestar del síntoma (gesto de incomodidad genuino) para síntomas.
Identidad visual OBLIGATORIA (paleta real del logotipo del doctor): navy (#011033), azul cielo (#0098FD), fondo papel azulado frío — el rojo (#FC0100) NUNCA se usa en las imágenes generadas, es un acento exclusivo de la interfaz del sitio.
Restricciones: Cero sangre, cero hueso o tejido expuesto de forma realista, cero quirófano abierto explícito, cero rostros de pacientes reales o reconocibles, cero texto superpuesto. Prohibidos hologramas, neones, HUDs futuristas.
Formato: JPG horizontal de aspecto 16:10 (--ar 16:10 --v 6.0).

Color Palette: Navy (#011033), azul cielo (#0098FD), papel azulado frío de fondo.
Composition: Centrada, calmada, espacio negativo generoso.
Suffixes: realistic medical CGI or high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, sci-fi, text, watermark, signature, blood, gore, exposed bone, real identifiable patient, real x-ray.

Estas son instrucciones, no hagas imágenes todavía.
```

---

## 🩺 SECCIÓN 1: ENFERMEDADES

### 1. Hernia de Disco (Lumbar y Cervical) (`public/images/diseases/hernia-disco.jpg`)
```text
Contexto clínico: Hernia de Disco (Lumbar y Cervical).
Render 3D anatómico de una silueta de torso completo mostrando la columna vertebral, con un acercamiento esquemático a un disco intervertebral desplazado comprimiendo una raíz nerviosa cercana — la silueta corporal permanece visible alrededor del acercamiento para dar contexto de ubicación.
Color Palette: Azul cielo (#0098FD) acento en el disco afectado, navy (#011033) en la silueta de la columna, fondo papel azulado.
Composition: Silueta de torso completa, columna centrada en el acercamiento, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, exposed bone.
```

### 2. Lumbalgia Mecánica Crónica (`public/images/diseases/lumbalgia.jpg`)
```text
Contexto clínico: Lumbalgia Mecánica Crónica.
Render 3D anatómico de una silueta de torso mostrando la columna lumbar, con la musculatura paravertebral resaltada sutilmente en azul cielo para indicar tensión/sobrecarga, sin elementos gráficos de lesión.
Color Palette: Azul cielo (#0098FD) en la musculatura, navy (#011033) en la columna, fondo papel azulado.
Composition: Silueta de torso completa, zona lumbar centrada, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

### 3. Fractura de Cadera (`public/images/diseases/fractura-cadera.jpg`)
```text
Contexto clínico: Fractura de Cadera (fractura de fémur proximal).
Render 3D anatómico de una silueta de pelvis y muslo en vista translúcida, mostrando el extremo superior del fémur con una línea de fractura clara pero no gráfica — silueta corporal visible para contexto de ubicación.
Color Palette: Azul cielo (#0098FD) en la línea de fractura, navy (#011033) en el hueso, fondo papel azulado.
Composition: Silueta de cadera y muslo, zona de fractura centrada, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 4. Fractura Vertebral por Osteoporosis (`public/images/diseases/fractura-vertebral-osteoporosis.jpg`)
```text
Contexto clínico: Fractura Vertebral por Osteoporosis (fractura por compresión).
Render 3D anatómico de una silueta de columna mostrando una vértebra ligeramente colapsada/comprimida en comparación con las vértebras sanas adyacentes, tono educativo y esperanzador, no alarmista.
Color Palette: Azul cielo (#0098FD) en la vértebra afectada, navy (#011033) en la columna sana, fondo papel azulado.
Composition: Silueta de columna completa, vértebra afectada centrada, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 5. Gonartrosis (Artrosis de Rodilla) (`public/images/diseases/gonartrosis.jpg`)
```text
Contexto clínico: Gonartrosis (Artrosis de Rodilla).
Render 3D anatómico de una silueta de pierna mostrando la articulación de la rodilla, con el cartílago desgastado resaltado sutilmente y un espacio articular reducido — silueta corporal visible para contexto.
Color Palette: Azul cielo (#0098FD) en la zona de desgaste, navy (#011033) en los huesos, fondo papel azulado.
Composition: Silueta de pierna, rodilla centrada en el acercamiento, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 6. Coxartrosis (Artrosis de Cadera) (`public/images/diseases/coxartrosis.jpg`)
```text
Contexto clínico: Coxartrosis (Artrosis de Cadera).
Render 3D anatómico de una silueta de pelvis mostrando la articulación de la cadera, con el cartílago desgastado resaltado sutilmente en la cabeza femoral y el acetábulo — silueta corporal visible para contexto.
Color Palette: Azul cielo (#0098FD) en la zona de desgaste, navy (#011033) en los huesos, fondo papel azulado.
Composition: Silueta de pelvis, cadera centrada en el acercamiento, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 7. Lesiones Deportivas (`public/images/diseases/lesiones-deportivas.jpg`)
```text
Contexto clínico: Lesiones Deportivas (ligamentarias y meniscales de rodilla).
Render 3D anatómico de una silueta de rodilla en movimiento deportivo, mostrando el ligamento cruzado anterior y los meniscos resaltados esquemáticamente, sin elementos gráficos de lesión.
Color Palette: Azul cielo (#0098FD) en ligamentos/meniscos, navy (#011033) en huesos, fondo papel azulado.
Composition: Silueta de rodilla, estructuras ligamentarias centradas, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

### 8. Estenosis del Canal Lumbar (`public/images/diseases/estenosis-canal-lumbar.jpg`)
```text
Contexto clínico: Estenosis del Canal Lumbar.
Render 3D anatómico de una silueta de columna lumbar en corte transversal esquemático, mostrando el canal espinal estrechado por engrosamiento de ligamentos y hueso — silueta corporal de referencia visible alrededor.
Color Palette: Azul cielo (#0098FD) en el canal estrechado, navy (#011033) en la columna, fondo papel azulado.
Composition: Silueta de columna lumbar, canal espinal centrado, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 9. Escoliosis (`public/images/diseases/escoliosis.jpg`)
```text
Contexto clínico: Escoliosis.
Render 3D anatómico de una silueta de espalda completa mostrando la columna vertebral con una curvatura lateral clara pero estilizada, tono educativo, nunca alarmista.
Color Palette: Azul cielo (#0098FD) en la curvatura, navy (#011033) en la columna recta de referencia, fondo papel azulado.
Composition: Silueta de espalda completa, curvatura centrada, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

### 10. Espondilolistesis (`public/images/diseases/espondilolistesis.jpg`)
```text
Contexto clínico: Espondilolistesis (deslizamiento vertebral).
Render 3D anatómico de una silueta de columna lumbar mostrando dos vértebras, una ligeramente desplazada hacia adelante respecto a la de abajo — silueta corporal visible para contexto.
Color Palette: Azul cielo (#0098FD) en la vértebra desplazada, navy (#011033) en la columna, fondo papel azulado.
Composition: Silueta de columna lumbar, segmento desplazado centrado, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 11. Ciática (Radiculopatía Lumbar) (`public/images/diseases/ciatica.jpg`)
```text
Contexto clínico: Ciática (Radiculopatía Lumbar).
Render 3D anatómico de una silueta de cuerpo completo (espalda baja y pierna) mostrando el trayecto del nervio ciático resaltado desde la columna lumbar hasta el pie, con un punto de compresión marcado cerca de la columna.
Color Palette: Azul cielo (#0098FD) en el trayecto nervioso, navy (#011033) en la silueta corporal, fondo papel azulado.
Composition: Silueta de cuerpo completo, trayecto del nervio centrado, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

### 12. Síndrome del Túnel Carpiano (`public/images/diseases/tunel-carpiano.jpg`)
```text
Contexto clínico: Síndrome del Túnel Carpiano.
Render 3D anatómico de una silueta de mano y muñeca mostrando el nervio mediano resaltado a su paso por el túnel carpiano, con un punto de compresión marcado esquemáticamente, sin elementos gráficos.
Color Palette: Azul cielo (#0098FD) en el nervio mediano, navy (#011033) en los huesos de la muñeca, fondo papel azulado.
Composition: Silueta de mano y muñeca, túnel carpiano centrado, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

### 13. Tendinitis del Hombro (Síndrome de Manguito Rotador) (`public/images/diseases/tendinitis-hombro.jpg`)
```text
Contexto clínico: Tendinitis del Hombro (Manguito Rotador).
Render 3D anatómico de una silueta de hombro y brazo mostrando los tendones del manguito rotador resaltados esquemáticamente con un tono de inflamación sutil, sin elementos gráficos de desgarro.
Color Palette: Azul cielo (#0098FD) en los tendones inflamados, navy (#011033) en el hueso del hombro, fondo papel azulado.
Composition: Silueta de hombro y brazo, manguito rotador centrado, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

---

## 🛠️ SECCIÓN 2: SERVICIOS

### 1. Cirugía de Columna Mínimamente Invasiva (`public/images/services/cirugia-columna-minima-invasiva.jpg`)
```text
Contexto clínico: Cirugía de Columna Mínimamente Invasiva.
Fotografía clínica editorial de un equipo quirúrgico en quirófano moderno y luminoso, manos enguantadas preparando instrumental especializado de mínima invasión junto a un monitor de navegación, momento previo al procedimiento, sin detalle gráfico.
Color Palette: Azul cielo (#0098FD) acento, metal quirúrgico realista, blanco de quirófano.
Composition: Equipo e instrumental centrados, espacio negativo generoso, sin rostros identificables.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail, real identifiable patient.
```

### 2. Discectomía Endoscópica Lumbar (`public/images/services/discectomia-endoscopica-lumbar.jpg`)
```text
Contexto clínico: Discectomía Endoscópica Lumbar.
Fotografía clínica editorial de manos enguantadas de un cirujano operando un endoscopio de columna conectado a un monitor de alta definición en quirófano, vista del monitor desenfocada, momento del procedimiento.
Color Palette: Azul cielo (#0098FD) acento, metal quirúrgico realista, blanco de quirófano.
Composition: Endoscopio y manos centrados, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, real identifiable patient.
```

### 3. Cirugía Endoscópica de Columna (`public/images/services/cirugia-endoscopica-columna.jpg`)
```text
Contexto clínico: Cirugía Endoscópica de Columna.
Fotografía clínica editorial de una torre de endoscopia de columna completa (monitor, cámara, fuente de luz) en un quirófano moderno y luminoso, sin personal ni paciente presente, estilo catálogo médico premium.
Color Palette: Azul cielo (#0098FD) acento, equipo realista, blanco de quirófano.
Composition: Torre de endoscopia centrada, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

### 4. Vertebroplastia (`public/images/services/vertebroplastia.jpg`)
```text
Contexto clínico: Vertebroplastia.
Fotografía clínica editorial de un equipo de fluoroscopia (arco en C) en sala de procedimientos luminosa, con instrumental de inyección guiada ordenado cerca, sin paciente presente, estilo catálogo médico premium.
Color Palette: Azul cielo (#0098FD) acento, metal/equipo realista, blanco clínico.
Composition: Equipo de fluoroscopia centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, real diagnostic imagery.
```

### 5. Artrodesis Vertebral (Fusión Espinal) (`public/images/services/artrodesis-vertebral.jpg`)
```text
Contexto clínico: Artrodesis Vertebral (Fusión Espinal).
Fotografía clínica editorial de manos enguantadas de un cirujano sosteniendo implantes de fusión espinal (tornillos y barra) sobre una charola estéril en quirófano, momento de preparación previo al procedimiento.
Color Palette: Azul cielo (#0098FD) acento, metal quirúrgico realista, blanco de quirófano.
Composition: Implantes y manos centrados, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, real identifiable patient.
```

### 6. Osteosíntesis de Fracturas (`public/images/services/osteosintesis-fracturas.jpg`)
```text
Contexto clínico: Osteosíntesis de Fracturas.
Fotografía clínica editorial de instrumental de fijación de fracturas (placas, tornillos, clavo intramedular) ordenado sobre charola estéril en quirófano, estilo catálogo médico premium.
Color Palette: Azul cielo (#0098FD), metal quirúrgico realista, blanco de fondo.
Composition: Instrumental centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

### 7. Prótesis de Rodilla (Artroplastia Total de Rodilla) (`public/images/services/protesis-rodilla.jpg`)
```text
Contexto clínico: Prótesis de Rodilla (Artroplastia Total de Rodilla).
Fotografía clínica editorial de un implante protésico de rodilla real junto a su empaque estéril sobre una superficie clínica limpia, estilo catálogo médico premium.
Color Palette: Azul cielo (#0098FD) acento, blanco clínico, materiales médicos realistas.
Composition: Implante centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

### 8. Prótesis de Cadera (Artroplastia Total de Cadera) (`public/images/services/protesis-cadera.jpg`)
```text
Contexto clínico: Prótesis de Cadera (Artroplastia Total de Cadera).
Fotografía clínica editorial de un implante protésico de cadera real junto a su empaque estéril sobre una superficie clínica limpia, estilo catálogo médico premium.
Color Palette: Azul cielo (#0098FD) acento, blanco clínico, materiales médicos realistas.
Composition: Implante centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

### 9. Artroscopia de Rodilla (`public/images/services/artroscopia-rodilla.jpg`)
```text
Contexto clínico: Artroscopia de Rodilla.
Fotografía clínica editorial de manos enguantadas de un cirujano operando una torre de artroscopia (monitor y cámara) en quirófano, vista del monitor desenfocada, momento del procedimiento.
Color Palette: Azul cielo (#0098FD) acento, metal quirúrgico realista, blanco de quirófano.
Composition: Torre de artroscopia y manos centradas, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, real identifiable patient.
```

### 10. Reconstrucción de Ligamento Cruzado Anterior (`public/images/services/reconstruccion-lca.jpg`)
```text
Contexto clínico: Reconstrucción de Ligamento Cruzado Anterior.
Fotografía clínica editorial de instrumental artroscópico especializado para reconstrucción ligamentaria (anclajes, guías) ordenado sobre charola estéril, estilo catálogo médico premium.
Color Palette: Azul cielo (#0098FD), metal quirúrgico realista, blanco de fondo.
Composition: Instrumental centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

### 11. Infiltración Epidural de Columna (`public/images/services/infiltracion-epidural.jpg`)
```text
Contexto clínico: Infiltración Epidural de Columna.
Fotografía clínica editorial de un equipo de fluoroscopia en sala de procedimientos luminosa, con jeringa e instrumental de infiltración ordenado cerca, sin paciente presente, estilo catálogo médico premium.
Color Palette: Azul cielo (#0098FD) acento, equipo realista, blanco clínico.
Composition: Equipo centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

### 12. Reparación Artroscópica de Manguito Rotador (`public/images/services/reparacion-manguito-rotador.jpg`)
```text
Contexto clínico: Reparación Artroscópica de Manguito Rotador.
Fotografía clínica editorial de manos enguantadas de un cirujano operando instrumental artroscópico de hombro en quirófano moderno, monitor desenfocado al fondo mostrando una vista esquemática.
Color Palette: Azul cielo (#0098FD), metal quirúrgico realista, blanco de quirófano.
Composition: Manos e instrumental centrados, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, real identifiable patient.
```

### 13. Liberación del Túnel Carpiano (`public/images/services/liberacion-tunel-carpiano.jpg`)
```text
Contexto clínico: Liberación del Túnel Carpiano.
Fotografía clínica editorial de instrumental quirúrgico menor para cirugía de mano (bisturí, separador) ordenado sobre charola estéril, estilo catálogo médico limpio.
Color Palette: Azul cielo (#0098FD), metal quirúrgico realista, blanco de fondo.
Composition: Instrumental centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

---

## 🩻 SECCIÓN 3: SÍNTOMAS

### 1. Dolor Lumbar (`public/images/symptoms/dolor-lumbar.jpg`)
```text
Contexto clínico: Dolor Lumbar.
Fotografía editorial cálida de una persona adulta de pie sosteniendo su espalda baja con ambas manos, gesto claro de malestar (ceño fruncido, postura encorvada), nunca neutro ni feliz.
Color Palette: Azul cielo (#0098FD) en fondo/vestuario, tonos de piel naturales.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 2. Dolor en Rodilla (`public/images/symptoms/dolor-rodilla.jpg`)
```text
Contexto clínico: Dolor en Rodilla.
Fotografía editorial cálida de una persona sentada sosteniendo su rodilla con ambas manos, gesto de malestar genuino, encuadre que incluye la pierna completa para contexto.
Color Palette: Azul cielo (#0098FD) acento, tonos de piel naturales.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 3. Dolor en Cadera (`public/images/symptoms/dolor-cadera.jpg`)
```text
Contexto clínico: Dolor en Cadera.
Fotografía editorial cálida de una persona de pie sosteniendo su cadera con una mano, gesto de malestar genuino, ligera inclinación del cuerpo hacia el lado afectado.
Color Palette: Azul cielo (#0098FD) acento, tonos de piel naturales.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 4. Adormecimiento de Brazos y Piernas (`public/images/symptoms/adormecimiento-extremidades.jpg`)
```text
Contexto clínico: Adormecimiento de Brazos y Piernas.
Fotografía editorial discreta de una persona sacudiendo o frotando su brazo con expresión de incomodidad leve, sugiriendo el síntoma a través del gesto.
Color Palette: Azul cielo (#0098FD) acento, tonos de piel naturales.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 5. Hormigueo en Brazos y Piernas (`public/images/symptoms/hormigueo-extremidades.jpg`)
```text
Contexto clínico: Hormigueo en Brazos y Piernas.
Fotografía editorial discreta de una persona tocándose la mano o el antebrazo con expresión de atención/incomodidad leve, sugiriendo una sensación anormal.
Color Palette: Azul cielo (#0098FD) acento, tonos de piel naturales.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 6. Dolor de Cuello (Cervicalgia) (`public/images/symptoms/dolor-cuello.jpg`)
```text
Contexto clínico: Dolor de Cuello (Cervicalgia).
Fotografía editorial cálida de una persona sentada sosteniendo su cuello con una mano, gesto de malestar genuino, cabeza ligeramente inclinada.
Color Palette: Azul cielo (#0098FD) acento, tonos de piel naturales.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 7. Dolor Irradiado a la Pierna (Ciática) (`public/images/symptoms/dolor-irradiado-pierna.jpg`)
```text
Contexto clínico: Dolor Irradiado a la Pierna (Ciática).
Fotografía editorial cálida de una persona de pie sosteniendo la parte posterior de su muslo y espalda baja con gesto de dolor intenso, postura ligeramente encorvada.
Color Palette: Azul cielo (#0098FD) acento, tonos de piel naturales.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 8. Rigidez Articular (`public/images/symptoms/rigidez-articular.jpg`)
```text
Contexto clínico: Rigidez Articular.
Fotografía editorial cálida de una persona adulta estirando lentamente su rodilla o cadera al levantarse de una silla, gesto de esfuerzo/incomodidad leve.
Color Palette: Azul cielo (#0098FD) acento, tonos de piel naturales.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 9. Debilidad en Piernas (`public/images/symptoms/debilidad-piernas.jpg`)
```text
Contexto clínico: Debilidad en Piernas.
Fotografía editorial discreta de una persona apoyándose en una pared o barandal al caminar, expresión de esfuerzo/precaución, sugiriendo inestabilidad sin caída.
Color Palette: Azul cielo (#0098FD) acento, tonos de piel naturales.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 10. Chasquidos o Crujidos Articulares (`public/images/symptoms/crujidos-articulares.jpg`)
```text
Contexto clínico: Chasquidos o Crujidos Articulares.
Fotografía editorial cálida de una persona flexionando su rodilla con la mano cerca de la articulación, expresión de atención leve, sugiriendo que percibe un sonido articular.
Color Palette: Azul cielo (#0098FD) acento, tonos de piel naturales.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 11. Dificultad para Caminar o Subir Escaleras (`public/images/symptoms/dificultad-caminar-escaleras.jpg`)
```text
Contexto clínico: Dificultad para Caminar o Subir Escaleras.
Fotografía editorial cálida de una persona adulta subiendo escaleras con esfuerzo visible, una mano en el barandal, gesto de incomodidad genuino.
Color Palette: Azul cielo (#0098FD) acento, tonos de piel naturales.
Composition: Centrada, escalera visible de contexto, espacio negativo generoso.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 12. Dolor Después de Actividad Física o Deportes (`public/images/symptoms/dolor-post-actividad-fisica.jpg`)
```text
Contexto clínico: Dolor Después de Actividad Física o Deportes.
Fotografía editorial cálida de una persona sentada tras hacer ejercicio sosteniendo su rodilla u hombro con gesto de malestar, ropa deportiva, entorno luminoso.
Color Palette: Azul cielo (#0098FD) en vestuario/fondo, tonos de piel naturales.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```
