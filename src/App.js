import { useState } from "react";

// ─── THEORY CONTENT (template literals separados del array de datos) ──────────

const T = {
  p1w1d1: `QA vs QC vs Testing — diferencias clave:

**QA (Quality Assurance):** Proceso PREVENTIVO. Mejora el proceso de desarrollo para que los defectos no aparezcan. Es proactivo.

**QC (Quality Control):** Proceso REACTIVO. Inspecciona el producto ya construido para encontrar defectos.

**Testing:** Actividad técnica de ejecutar el software para encontrar bugs. Es parte del QC.

**Analogía:** Si construyes una casa:
- QA = Revisar que los planos sean correctos y que el proceso sea el correcto
- QC = Inspeccionar la casa terminada
- Testing = Abrir y cerrar puertas para ver si funcionan

**El QA moderno hace todo lo anterior.** No solo "rompe" cosas, sino que participa desde los requisitos hasta la entrega.`,

  p1w1d2: `El **SDLC (Software Development Life Cycle)** es el proceso completo para construir software:

1. **Requisitos** → QA revisa que sean claros y testeables
2. **Diseño** → QA detecta problemas antes de codificar
3. **Desarrollo** → QA prepara casos de prueba
4. **Testing** → QA ejecuta pruebas
5. **Deploy** → QA valida en producción
6. **Mantenimiento** → QA hace regresión

**Metodologías:**
- **Waterfall:** Secuencial. Testing al final. Anticuado.
- **Agile/Scrum:** Iterativo. Testing en cada Sprint (2 semanas).
- **Kanban:** Flujo continuo sin sprints fijos.

**En Scrum el QA participa en:** Daily, Sprint Planning, Sprint Review, Retrospectiva y refinamiento de historias de usuario.`,

  p1w1d3: `**Tipos de pruebas FUNCIONALES** (¿hace lo que debe hacer?):
- **Smoke Testing:** Prueba rápida de las funciones principales. Si falla → no vale la pena testear más.
- **Sanity Testing:** Después de un fix, verificas que ESA parte específica funciona.
- **Regresión:** Verificas que lo que YA funcionaba sigue funcionando después de cambios.
- **E2E (End to End):** Flujo completo del usuario. Ej: Registro → Login → Compra → Pago.

**Tipos NO FUNCIONALES** (¿qué tan bien lo hace?):
- **Performance:** ¿Es rápido? ¿Soporta carga?
- **Seguridad:** ¿Es vulnerable?
- **Usabilidad:** ¿Es fácil de usar?
- **Compatibilidad:** ¿Funciona en Chrome, Firefox, móvil?

**Regla de oro:** Siempre empieza con Smoke, luego Sanity, luego Regresión completa.`,

  p1w1d4: `La **Pirámide de Testing** (Mike Cohn) define cuántos tests de cada tipo debes tener:

- **Arriba (pocos): E2E / UI Tests** — Costosos, lentos, frágiles. Ej: Cypress automatizando el navegador.
- **Medio: Integration Tests** — Pruebas de APIs. Ej: Karate, Postman automatizado.
- **Abajo (muchos): Unit Tests** — Rápidos, baratos, prueban funciones aisladas.

**Regla práctica: 70% unitarias / 20% integración / 10% E2E**

**El anti-patrón "Ice Cream Cone"** = muchos E2E, pocos unitarios → lento, caro, inestable.

**Niveles de prueba:**
1. Unitarias → función o método individual
2. Integración → dos módulos juntos
3. Sistema → todo el sistema completo
4. Aceptación (UAT) → el cliente valida`,

  p1w1d5: `**Ejercicio del día:**

Entra a amazon.com (o cualquier e-commerce) y documenta en Google Sheets:

1. **Módulo Login:** Lista 10 casos (credenciales válidas, inválidas, campo vacío, SQL injection, etc.)
2. **Módulo Búsqueda:** Lista 8 casos (término válido, sin resultados, caracteres especiales)
3. **Módulo Carrito:** Lista 8 casos (agregar, eliminar, cantidad, producto agotado)

**Formato de caso de prueba:**
ID | Título | Precondición | Pasos | Resultado Esperado | Resultado Real | Estado

**¿Por qué esto es importante?** Porque en tu primer trabajo te van a pedir exactamente esto. Es el "hola mundo" del QA.`,

  p1w2d1: `Un caso de prueba bien escrito tiene:

**Estructura obligatoria:**
- **ID:** TC-LOGIN-001
- **Título:** Verificar login con credenciales válidas
- **Prioridad:** Alta / Media / Baja
- **Precondición:** Usuario registrado en el sistema
- **Pasos:** 1) Abrir URL 2) Ingresar email 3) Ingresar password 4) Click en Login
- **Datos de prueba:** email: test@test.com / pass: Test123!
- **Resultado Esperado:** Usuario entra al dashboard
- **Resultado Real:** (se llena al ejecutar)
- **Estado:** PASS / FAIL / BLOCKED

**Principios:**
- Un caso = una cosa a verificar
- Pasos atómicos y reproducibles
- Cualquier persona del equipo debe poder ejecutarlo
- Sin ambigüedad: "ingresar datos correctos" es MALO, "ingresar email: test@gmail.com" es BUENO`,

  p1w2d2: `Estas técnicas permiten elegir CUÁNTOS y CUÁLES casos escribir de manera inteligente:

**1. Partición de Equivalencia:**
Divides los datos en grupos donde todos se comportan igual. Solo pruebas uno de cada grupo.

Ejemplo: Campo "edad" acepta 18-65:
- Partición válida: prueba con 30
- Partición inválida menor: prueba con 5
- Partición inválida mayor: prueba con 80

**2. Análisis de Valores Límite (BVA):**
Los bugs viven en los bordes. Prueba los extremos.
- Límite inferior: 17, 18, 19
- Límite superior: 64, 65, 66

**3. Tabla de Decisión:**
Para lógica compleja con múltiples condiciones. Crea una tabla de combinaciones y resultados.

**Regla práctica:** Con estas 3 técnicas cubres el 80% de los escenarios con el 20% del esfuerzo.`,

  p1w2d3: `**Un buen bug report tiene:**

- **Título:** "Login falla con email válido y contraseña correcta en Chrome 120" (específico y claro)
- **Ambiente:** OS, navegador, versión, URL
- **Severidad:** Critical / High / Medium / Low
- **Prioridad:** High / Medium / Low
- **Pasos para reproducir:** Numerados, exactos, reproducibles
- **Resultado Actual:** Qué pasa realmente
- **Resultado Esperado:** Qué debería pasar
- **Evidencia:** Screenshot, video, logs de consola

**Diferencia Severidad vs Prioridad:**
- Severidad = impacto técnico en el sistema
- Prioridad = urgencia para el negocio
- Ejemplo: "El logo se ve pixelado" → Severidad: Low, Prioridad: High (si hay presentación mañana)

**Ciclo de vida de un bug:** New → Assigned → In Progress → Fixed → Retest → Closed (o Reopened)`,

  p1w2d4: `**Tu misión:** Escribe 20 casos de prueba para el login de saucedemo.com

**Casos positivos (Happy Path):**
- Login válido con usuario standard_user
- Recordar sesión

**Casos negativos:**
- Email vacío + password lleno
- Email lleno + password vacío
- Ambos vacíos
- Email inválido (sin @)
- Password incorrecto
- Usuario bloqueado (locked_out_user)
- Inyección SQL en campos
- XSS básico en campos

**Edge cases:**
- Password con espacios al inicio/final
- Email en mayúsculas
- Password con caracteres especiales
- Copiar/pegar en campo password
- Campo password con máximo de caracteres

**Usuarios de saucedemo:**
- standard_user / secret_sauce (válido)
- locked_out_user / secret_sauce (bloqueado)
- problem_user / secret_sauce (con problemas)`,

  p1w2d5: `**Ejercicio final de la semana:**

Entra a https://the-internet.herokuapp.com y encuentra y reporta 5 bugs reales.

**Funcionalidades a explorar:**
- /login → Prueba casos edge
- /form_authentication → Formularios
- /dynamic_loading → Elementos dinámicos
- /upload → Subida de archivos
- /drag_and_drop → Drag and drop

**Por cada bug:**
1. Toma screenshot con anotaciones (usa Nimbus o Snipaste)
2. Graba video corto si es necesario (Loom gratis)
3. Llena el template completo en Jira o Trello
4. Sube todo a un repositorio GitHub

**Consejo:** No hay un "número correcto" de bugs. La práctica es encontrar, documentar y reproducir. La calidad del reporte importa más que la cantidad.`,

  p1w3d1: `HTTP es el lenguaje de la web. Cada vez que tu navegador pide algo, habla HTTP.

**Métodos HTTP:**
- **GET** → Obtener datos. No modifica nada. Ej: Listar usuarios
- **POST** → Crear un recurso nuevo. Ej: Registrar usuario
- **PUT** → Reemplazar un recurso completo
- **PATCH** → Actualizar campos específicos
- **DELETE** → Eliminar un recurso

**Status Codes más importantes:**
- 200 OK, 201 Created, 204 No Content
- 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found
- 500 Internal Server Error, 503 Service Unavailable

**Headers importantes:**
- Content-Type: application/json
- Authorization: Bearer {token}
- Accept: application/json`,

  p1w3d2: `**API (Application Programming Interface):** Interfaz que permite que dos sistemas se comuniquen.

**REST** es un conjunto de reglas para diseñar APIs usando HTTP.

**JSON (JavaScript Object Notation):**
\`\`\`json
{ "id": 1, "nombre": "Santiago", "activo": true, "roles": ["qa", "developer"] }
\`\`\`

**Endpoints típicos de un API REST:**
- GET /api/users → Lista todos los usuarios
- GET /api/users/1 → Usuario con ID 1
- POST /api/users → Crea usuario nuevo
- PUT /api/users/1 → Actualiza usuario 1
- DELETE /api/users/1 → Elimina usuario 1

**Tipos de autenticación:**
- Basic Auth: usuario:password en base64 (inseguro)
- API Key: Header con clave fija
- Bearer Token / JWT: Token en header Authorization
- OAuth2: Flujo con client_id + secret → access_token

**Como QA debes verificar:** Status code, JSON válido, campos esperados, tiempos de respuesta.`,

  p1w3d3: `**Postman** es la herramienta #1 para testear APIs manualmente.

**Conceptos clave:**
- **Workspace:** Tu espacio de trabajo
- **Collection:** Carpeta de requests relacionados
- **Environment:** Set de variables (dev, staging, prod)
- **Variable:** base_url, token

**Tu primera colección en JSONPlaceholder:**
1. Crea colección "JSONPlaceholder API"
2. GET https://jsonplaceholder.typicode.com/posts
3. GET https://jsonplaceholder.typicode.com/posts/1
4. POST https://jsonplaceholder.typicode.com/posts con body:
   { "title": "Mi post", "body": "Contenido", "userId": 1 }

**Variables de entorno:**
1. Crea environment "Dev"
2. Variable: base_url = https://jsonplaceholder.typicode.com
3. Usa {{base_url}}/posts en tus requests`,

  p1w3d4: `**Tests automáticos en Postman (JavaScript):**

En la pestaña "Tests" de cada request puedes escribir:

pm.test("Status 200", () => {
  pm.response.to.have.status(200);
});

pm.test("Tiene ID", () => {
  const json = pm.response.json();
  pm.expect(json.id).to.be.a('number');
});

// Guardar valor en variable de ambiente
pm.environment.set("post_id", pm.response.json().id);

// Verificar tiempo de respuesta
pm.test("Responde en menos de 2s", () => {
  pm.expect(pm.response.responseTime).to.be.below(2000);
});

**Pre-request Script:** Código que se ejecuta ANTES de enviar el request. Útil para generar datos dinámicos como emails únicos por timestamp.`,

  p1w3d5: `**Proyecto de la semana:**

Crea una colección Postman para ReqRes API (reqres.in) con al menos 15 requests y tests:

**Endpoints a cubrir:**
- GET /api/users → Lista usuarios (verifica status 200, que data es array)
- GET /api/users/2 → Usuario específico (verifica nombre y email)
- GET /api/users/999 → Usuario inexistente (verifica status 404)
- POST /api/users → Crear usuario (verifica status 201, id generado)
- PUT /api/users/2 → Actualizar (verifica status 200)
- DELETE /api/users/2 → Eliminar (verifica status 204)
- POST /api/login → Login válido (guarda token en variable)
- POST /api/login → Login inválido (verifica error 400)

**Entregable (subir a GitHub):**
1. Colección exportada como JSON
2. Environment exportado
3. Screenshot de los tests pasando
4. README con descripción de la colección`,

  p1w4d1: `Git es el sistema de control de versiones más usado. Como QA lo necesitas para guardar tu código de automatización.

**Comandos esenciales:**

git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"

git init          → Iniciar repositorio
git clone URL     → Clonar repo existente
git status        → Ver estado actual
git add .         → Agregar todos los cambios
git commit -m "mensaje"  → Guardar cambio con mensaje
git push origin main     → Subir a GitHub
git pull                 → Bajar cambios del remoto

**Ramas (branches):**
git checkout -b nueva-rama   → Crear y cambiar a nueva rama
git merge nueva-rama          → Fusionar rama

**Flujo recomendado:** main (producción) → develop → feature/login-tests`,

  p1w4d2: `Como QA necesitas SQL para validar que los datos se guardaron correctamente en la base de datos.

**Comandos que más usarás:**

SELECT * FROM usuarios;
SELECT nombre, email FROM usuarios WHERE activo = 1;
SELECT * FROM pedidos WHERE fecha >= '2024-01-01';
SELECT * FROM usuarios WHERE nombre LIKE '%Santiago%';
SELECT * FROM logs ORDER BY fecha DESC LIMIT 10;
SELECT COUNT(*) FROM usuarios WHERE activo = 1;

-- Unir tablas
SELECT u.nombre, p.total
FROM usuarios u
JOIN pedidos p ON u.id = p.usuario_id;

-- Verificar datos de un test
SELECT * FROM usuarios WHERE email = 'test@test.com';

**Caso de uso QA:** "Verifiqué que el registro funciona en la UI. Ahora confirmo en DB que el usuario se guardó correctamente y que el password está encriptado."`,

  p1w4d3: `**DevTools** (F12) es tu mejor amigo como QA. Te muestra todo lo que pasa en el navegador.

**Pestaña Network:**
- Ver todas las requests HTTP que hace la página
- Ver status codes, headers, body de requests y responses
- Copiar request como cURL para importar en Postman
- Filtrar por XHR/Fetch para ver solo llamadas a APIs

**Pestaña Console:**
- Ver errores JavaScript
- Ejecutar JS en tiempo real
- Ver logs del sistema

**Pestaña Application:**
- Ver cookies, localStorage, sessionStorage
- Ver tokens guardados
- Limpiar datos de sesión para testing

**Pestaña Elements:**
- Inspeccionar HTML/CSS
- Encontrar selectores para automatización

**Tip QA:** Cuando reportes un bug, siempre adjunta screenshot de la consola (errores JS) y de Network (request fallida con su respuesta).`,

  p1w4d4: `**Ejercicio del día:**

1. Ve a https://reqres.in/
2. Abre DevTools (F12) → Network
3. Haz clic en cualquier botón de ejemplo
4. Observa las requests que se disparan
5. Haz clic derecho en una request → "Copy as cURL"
6. Pega ese cURL en Postman (Import → Raw Text)
7. Verifica que funciona igual desde Postman

**Reto extra en saucedemo.com:**
- ¿Qué cookies se crean al hacer login?
- ¿Hay datos en localStorage?
- ¿Hay errores en la consola?
- ¿Qué requests HTTP se hacen al hacer login?

Documenta todo en Google Sheets o Notion.`,

  p1w4d5: `**¡Felicidades! Terminaste la Fase 1.** Hoy organizas todo lo que creaste.

**Tu portfolio GitHub debe tener:**

qa-portfolio/
  test-cases/     → Tus casos de prueba en .xlsx o .md
  bug-reports/    → Screenshots y reportes de bugs
  postman/        → Colección y environment exportados
  README.md       → Descripción de qué aprendiste

**Autoevaluación — ¿puedes responder esto?**
- ¿Cuál es la diferencia entre QA y QC?
- ¿Qué hace un QA en un sprint de Scrum?
- ¿Qué es la pirámide de testing?
- ¿Cómo reportarías un bug de severity Critical?
- ¿Para qué sirve el método POST?
- ¿Qué significa un 401 vs 403?
- ¿Qué hace git push?
- ¿Para qué usas SELECT en SQL?

Si puedes responder todo → ¡Avanza a Fase 2!`,

  p2w5d1: `Tests automáticos en Postman se escriben en JavaScript en la pestaña "Tests":

pm.test("Status 200", () => { pm.response.to.have.status(200); });

pm.test("Tiene datos", () => {
  const json = pm.response.json();
  pm.expect(json.id).to.be.a("number");
  pm.expect(json.email).to.include("@");
  pm.expect(json.data).to.be.an("array");
  pm.expect(json.data.length).to.be.above(0);
});

pm.test("Responde rápido", () => {
  pm.expect(pm.response.responseTime).to.be.below(3000);
});

// Guardar para siguiente request
pm.environment.set("userId", pm.response.json().id);`,

  p2w5d2: `El data-driven testing ejecuta el mismo test con diferentes datos. En Postman usas el Collection Runner con CSV.

**Crea un archivo datos.csv:**
email,password,expected_status
user@test.com,Pass123!,200
wrong@test.com,badpass,401
,Pass123!,400

**En el test de Postman:**
pm.test("Status correcto", () => {
  pm.response.to.have.status(
    parseInt(pm.iterationData.get("expected_status"))
  );
});

**En el body del request:**
{ "email": "{{email}}", "password": "{{password}}" }

Luego en Collection Runner: seleccionas el archivo CSV y ejecuta. Cada fila = una iteración del test.`,

  p2w5d3: `**Newman** es el CLI runner de Postman. Permite ejecutar colecciones sin abrir la interfaz gráfica — esencial para CI/CD.

**Instalación:**
npm install -g newman
npm install -g newman-reporter-htmlextra

**Uso básico:**
newman run mi_coleccion.json
newman run coleccion.json -e environment.json
newman run coleccion.json -d datos.csv

**Generar reporte HTML profesional:**
newman run coleccion.json \\
  -e environment.json \\
  -r htmlextra \\
  --reporter-htmlextra-export reporte.html

El resultado es un archivo HTML profesional con todos los tests, tiempos de respuesta y detalles. Esto es exactamente lo que piden en proyectos reales.`,

  p2w5d4: `Patrón clave en automatización API: Login → Guardar token → Usar en todos los requests.

**En la pestaña Tests del request de Login:**
const response = pm.response.json();
pm.environment.set("access_token", response.token);
pm.environment.set("user_id", response.user.id);

**En todos los demás requests:**
En Authorization → Type: Bearer Token → Token: {{access_token}}

O en Headers:
Authorization: Bearer {{access_token}}

**Pre-request Script para refrescar token automáticamente:**
const tokenExpiry = pm.environment.get("token_expiry");
if (!tokenExpiry || Date.now() > tokenExpiry) {
  // lógica para refrescar token
}

Este patrón es la base de la automatización de APIs con autenticación.`,

  p2w5d5: `**Proyecto de la semana:**

Suite Postman completa para ReqRes.in con mínimo 30 tests:

Estructura:
- Carpeta Auth: Login válido/inválido
- Carpeta Users: CRUD completo
- Carpeta Register: Registro válido/inválido
- Carpeta Edge Cases: 404s, valores límite

**Comando para generar reporte:**
newman run reqres_collection.json \\
  -e dev_environment.json \\
  -r htmlextra \\
  --reporter-htmlextra-export reports/reporte.html \\
  --reporter-htmlextra-title "ReqRes API Test Report"

**Entregable final:**
1. Colección exportada a GitHub
2. Reporte HTML generado con Newman
3. Screenshot del reporte
4. README con instrucciones de cómo ejecutar`,

  p2w6d1: `Solo necesitas Java básico para Karate. No te convertirás en desarrollador Java.

**Lo esencial:**
String nombre = "Santiago";
int edad = 28;
boolean activo = true;

if (edad >= 18) {
    System.out.println("Mayor de edad");
}

for (int i = 0; i < 5; i++) {
    System.out.println("Iteración " + i);
}

List<String> nombres = new ArrayList<>();
nombres.add("Ana");
nombres.add("Pedro");

En Karate usarás Java principalmente en los runners (clases que lanzan los tests). El código de los tests va en Gherkin/Karate DSL, no en Java.`,

  p2w6d2: `**Maven:** Herramienta que gestiona dependencias (como npm para Node.js).

**pom.xml básico para Karate:**
<project>
  <groupId>com.empresa</groupId>
  <artifactId>api-tests</artifactId>
  <version>1.0.0</version>
  <dependencies>
    <dependency>
      <groupId>com.intuit.karate</groupId>
      <artifactId>karate-junit5</artifactId>
      <version>1.4.1</version>
    </dependency>
  </dependencies>
</project>

**Comandos Maven:**
mvn test         → Ejecutar todos los tests
mvn clean test   → Limpiar y ejecutar

**Clase Java básica para Karate (Runner):**
public class ApiRunner {
    @Karate.Test
    Karate testAll() {
        return Karate.run("classpath:api").relativeTo(getClass());
    }
}`,

  p2w6d3: `**Paso a paso para configurar tu entorno Karate:**

1. Descargar Java JDK 17: https://adoptium.net → Temurin 17
   Verificar: java -version (debe mostrar openjdk version 17.x.x)

2. Descargar IntelliJ IDEA Community Edition (GRATIS)
   Instalar plugin: Cucumber/Gherkin para syntax highlighting

3. Crear proyecto Maven en IntelliJ:
   New Project → Maven → GroupId: com.tuempresa → ArtifactId: api-tests
   Agregar dependencia Karate en pom.xml → Recargar Maven

4. Estructura correcta:
   src/test/
     java/     → Aquí van los Runners (.java)
     resources/ → Aquí van los Feature files (.feature)

5. karate-config.js va en src/test/resources/`,

  p2w6d4: `**Gherkin** es el lenguaje con el que escribes los tests en Karate. Se lee como lenguaje natural.

Feature: Gestión de usuarios
  Como QA automatizador
  Quiero probar los endpoints de usuarios

  Background:
    * url 'https://reqres.in/api'

  Scenario: Obtener usuario existente
    Given path '/users/2'
    When method GET
    Then status 200
    And match response.data.email == 'janet.weaver@reqres.in'

  Scenario: Usuario no encontrado
    Given path '/users/999'
    When method GET
    Then status 404

**Palabras clave:**
- Feature: Nombre del módulo
- Scenario: Un caso de prueba
- Given: Precondición
- When: Acción
- Then: Verificación
- Background: Se ejecuta antes de cada Scenario`,

  p2w6d5: `**Tu primer feature file en Karate:**

# src/test/resources/users.feature
Feature: Users API

  Background:
    * url 'https://reqres.in/api'

  Scenario: Listar usuarios
    Given path '/users'
    And param page = 1
    When method GET
    Then status 200
    And match response.page == 1
    And match response.data == '#[6]'
    And match each response.data == { id: '#number', email: '#string' }

**Tu primer Runner:**
// src/test/java/UsersRunner.java
import com.intuit.karate.junit5.Karate;

public class UsersRunner {
    @Karate.Test
    Karate testUsers() {
        return Karate.run("users").relativeTo(getClass());
    }
}

Ejecuta con: mvn test`,

  p2w7d1: `**Karate DSL completo para requests:**

GET con parámetros:
Given url 'https://reqres.in/api/users'
And param page = 2
When method GET
Then status 200

POST con body JSON:
Given url 'https://reqres.in/api/users'
And request { name: 'Santiago', job: 'QA Engineer' }
When method POST
Then status 201
And match response.id == '#string'

Con headers:
Given url 'https://api.com/secure'
And header Authorization = 'Bearer ' + tokenVar
And header Content-Type = 'application/json'
When method GET
Then status 200`,

  p2w7d2: `**match** es la assertion más poderosa de Karate:

And match response.name == 'Santiago'           → Igualdad exacta
And match response.id == '#number'              → Es un número
And match response.email == '#string'           → Es un string
And match response.active == '#boolean'         → Es boolean
And match response.tags == '#array'             → Es un array
And match response.address == '#object'         → Es un objeto
And match response.createdAt == '#ignore'       → Ignorar campo
And match response.token == '#notnull'          → No es null
And match response contains { id: '#number' }  → Contiene el campo
And match each response.data == { id: '#number', email: '#string' }  → Valida cada elemento
And match response.data == '#[6]'              → Array con 6 elementos
And match response.data == '#[_ > 0]'         → Array no vacío`,

  p2w7d3: `**Variables en Karate:**

Feature: Variables

  Background:
    * def baseUrl = 'https://reqres.in/api'
    * url baseUrl

  Scenario: Crear y verificar usuario
    * def userName = 'Santiago QA'
    * def requestBody = { name: '#(userName)', job: 'QA Engineer' }

    Given path '/users'
    And request requestBody
    When method POST
    Then status 201

    * def createdId = response.id

    Given path '/users/' + createdId
    When method GET
    Then status 200

**def** → Define una variable
**#(variable)** → Interpolación de variable dentro de JSON`,

  p2w7d4: `**Scenario Outline** ejecuta el mismo escenario con diferentes datos:

Feature: Login tests

  Scenario Outline: Login con diferentes credenciales
    Given url 'https://reqres.in/api'
    And path '/login'
    And request { email: '<email>', password: '<password>' }
    When method POST
    Then status <expected_status>

    Examples:
      | email                  | password   | expected_status |
      | eve.holt@reqres.in     | cityslicka | 200             |
      | wrong@email.com        | wrongpass  | 400             |

**Data desde archivo JSON externo:**
* def testData = read('classpath:data/login_data.json')

Esto es equivalente al data-driven testing de Postman pero con Karate.`,

  p2w7d5: `**Proyecto de la semana:**

Suite Karate para Petstore API (petstore.swagger.io):

Estructura:
src/test/
  java/PetstoreRunner.java
  resources/
    karate-config.js
    pet/
      add_pet.feature
      get_pet.feature
      update_pet.feature
    data/pets.json

**karate-config.js:**
function fn() {
  var config = {
    baseUrl: 'https://petstore.swagger.io/v2'
  };
  return config;
}

Mínimo 15 escenarios cubriendo GET, POST, PUT y DELETE con validaciones de match completas.`,

  p2w8d1: `**callSingle** ejecuta un feature UNA SOLA VEZ por suite (perfecto para login):

// karate-config.js
function fn() {
  var config = {
    baseUrl: karate.properties['base.url'] || 'https://api.dev.com'
  };

  // Login solo una vez para toda la suite
  var result = karate.callSingle('classpath:auth/login.feature');
  config.accessToken = result.access_token;

  return config;
}

**auth/login.feature:**
Feature: Auth

  Scenario: Obtener token OAuth2
    Given url baseUrl + '/oauth/token'
    And form field grant_type = 'client_credentials'
    And form field client_id = karate.properties['client.id']
    When method POST
    Then status 200
    * def access_token = response.access_token

**Usar el token en cualquier feature:**
Given header Authorization = 'Bearer ' + accessToken`,

  p2w8d2: `**karate-config.js con múltiples ambientes:**

function fn() {
  var env = karate.env || 'dev';

  var config = {};

  if (env === 'dev') {
    config.baseUrl = 'https://api.dev.empresa.com';
  } else if (env === 'staging') {
    config.baseUrl = 'https://api.staging.empresa.com';
  } else if (env === 'prod') {
    config.baseUrl = 'https://api.empresa.com';
  }

  return config;
}

**Ejecutar en ambiente específico:**
mvn test -Dkarate.env=staging
mvn test -Dkarate.env=prod

**Secretos (nunca en el código):**
Usa variables del sistema o CI/CD:
mvn test -Dclient.secret=valor_secreto`,

  p2w8d3: `**Karate genera reportes HTML automáticamente** al ejecutar mvn test.
Los encuentras en: target/karate-reports/

**Configurar runner paralelo:**
import com.intuit.karate.Results;
import com.intuit.karate.Runner;

public class TestRunner {
    public static void main(String[] args) {
        Results results = Runner
            .path("classpath:api")
            .outputHtmlReport(true)
            .parallel(5);  // 5 threads en paralelo

        if (results.getFailCount() > 0) {
            throw new RuntimeException(results.getFailCount() + " tests fallaron");
        }
    }
}

**Ventajas del runner paralelo:** Si tienes 100 tests y cada uno tarda 1s, con paralelo(5) terminas en ~20s en vez de 100s.`,

  p2w8d4: `**Tags en Karate para ejecutar subconjuntos de tests:**

@smoke @regression
Feature: Users API

  @happy-path @critical
  Scenario: Login exitoso
    ...

  @negative @low-priority
  Scenario: Login con credenciales inválidas
    ...

**Ejecutar por tag:**
mvn test -Dkarate.options="--tags @smoke"
mvn test -Dkarate.options="--tags ~@wip"    → Excluir wip

**Estrategia de tags recomendada:**
- @smoke → Tests críticos, ejecutar en cada build (5-10 min)
- @regression → Suite completa, ejecutar nightly (30-60 min)
- @wip → En desarrollo, excluir de CI/CD
- @critical → Funcionalidades core del negocio`,

  p2w8d5: `**Proyecto completo de la semana:**

Refactoriza tu proyecto Karate con:

Estructura profesional:
src/test/resources/
  karate-config.js         → Ambientes + callSingle para auth
  auth/
    login.feature
  pets/
    add_pet.feature        → 5 escenarios
    find_pets.feature      → 5 escenarios
    update_pet.feature     → 3 escenarios
  data/
    valid_pets.json
    invalid_pets.json
  runners/
    SmokeRunner.java       → Solo @smoke
    RegressionRunner.java  → Suite completa

Requerimientos:
✅ callSingle para auth con OAuth2
✅ Múltiples ambientes (dev/staging)
✅ Tags organizados (@smoke, @regression)
✅ Reporte HTML generado
✅ README con instrucciones`,

  p2w9d1: `**Proyecto Final Fase 2 — Framework Karate Profesional:**

API a usar: Swagger PetStore (petstore.swagger.io) o cualquier API pública con auth.

Requerimientos mínimos:

ARQUITECTURA:
- karate-config.js con 2 ambientes (dev/staging)
- callSingle para autenticación
- Estructura de carpetas profesional
- Datos externos en archivos JSON

COBERTURA (mínimo 40 escenarios):
- CRUD completo de al menos 2 módulos
- Validaciones positivas y negativas
- Scenario Outlines para data-driven
- Edge cases y valores límite
- Validación de schema con match

REPORTES:
- Runner paralelo configurado
- Tags organizados (@smoke, @regression)
- Reporte HTML generado

GITHUB:
- Repositorio público con README profesional
- Screenshot del reporte corriendo
- Badge de estado

BONUS: GitHub Actions pipeline que ejecuta los tests en cada push.`,

  p3w10d1: `JavaScript ES6+ es el lenguaje de Cypress. Aprende lo esencial:

// Variables modernas (nunca uses var)
const nombre = 'Santiago';  // No cambia
let contador = 0;           // Puede cambiar

// Arrays
const frutas = ['manzana', 'pera', 'uva'];
frutas.push('naranja');
frutas[0];              // 'manzana'
frutas.includes('pera'); // true

// Objetos
const usuario = { nombre: 'Santiago', edad: 28, activo: true };
usuario.nombre;         // 'Santiago'

// Desestructuración
const { nombre, edad } = usuario;
const [primera, segunda] = frutas;

// Spread operator
const copia = { ...usuario, ciudad: 'Medellín' };`,

  p3w10d2: `Arrow functions y métodos de arrays que más usarás en tests:

// Arrow function
const saludar = (nombre) => 'Hola ' + nombre;

// Array.map → transformar
const doubles = [1,2,3].map(n => n * 2);  // [2, 4, 6]

// Array.filter → filtrar
const pares = [1,2,3,4].filter(n => n % 2 === 0);  // [2, 4]

// Array.find → encontrar uno
const tres = [1,2,3].find(n => n === 3);  // 3

// Array.forEach → iterar
[1,2,3].forEach(n => console.log(n));

// Array.includes → verificar
[1,2,3].includes(3);  // true

// Array.some → al menos uno cumple
[1,2,3].some(n => n > 2);  // true

// Array.every → todos cumplen
[2,4,6].every(n => n % 2 === 0);  // true`,

  p3w10d3: `Cypress maneja asincronía internamente, pero debes entender el concepto:

// Promise (forma antigua)
fetch('https://api.com/users')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error(error));

// Async/Await (forma moderna)
async function obtenerUsuarios() {
  try {
    const response = await fetch('https://api.com/users');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
  }
}

// En Cypress NO usas async/await directamente.
// Cypress tiene su propio sistema de comandos encadenados:
cy.get('[data-cy=login-btn]')
  .click()
  .should('be.visible');
// Cypress maneja el timing automáticamente.`,

  p3w10d4: `Node.js permite ejecutar JavaScript fuera del navegador. npm es el gestor de paquetes.

**Comandos npm esenciales:**
npm init -y                         → Crear proyecto (genera package.json)
npm install cypress --save-dev      → Instalar Cypress
npm install mochawesome --save-dev  → Instalar reporte
npm install                         → Instalar todo desde package.json
npm run test                        → Ejecutar script "test"

**package.json básico para Cypress:**
{
  "name": "cypress-suite",
  "scripts": {
    "cypress:open": "cypress open",
    "cypress:run": "cypress run",
    "test:smoke": "cypress run --spec 'cypress/e2e/smoke/**'"
  },
  "devDependencies": {
    "cypress": "^13.0.0",
    "mochawesome": "^7.1.3"
  }
}`,

  p3w10d5: `**Ejercicios específicos de JavaScript para QA:**

1. Función que valide si un email es válido (contiene @ y .)
2. Función que genere un email aleatorio para testing
3. Filtra un array de usuarios que tienen email @gmail.com
4. Transforma array de {nombre, precio} aplicando descuento del 10%
5. Dado un status code, retorna si es éxito (2xx), cliente (4xx) o servidor (5xx)
6. Ordena array de objetos por precio de menor a mayor
7. Dado un JSON de respuesta de API, extrae solo id, name, email
8. Genera datos de prueba: retorna objeto usuario con datos aleatorios
9. Verifica si un objeto tiene todos los campos requeridos
10. Parsea un string JSON y maneja el error si es inválido

Practica en: https://playcode.io (sin instalar nada)`,

  p3w11d1: `**Instalación de Cypress:**
mkdir cypress-suite && cd cypress-suite
npm init -y
npm install cypress --save-dev
npx cypress open  → Abre la interfaz gráfica

**Estructura generada:**
cypress/
  e2e/           → Tus tests aquí
  fixtures/      → Datos de prueba JSON
  support/
    commands.js      → Custom commands
    e2e.js           → Configuración global
cypress.config.js    → Config principal

**cypress.config.js:**
const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: false,
    screenshotOnRunFailure: true,
  }
});`,

  p3w11d2: `**La base de Cypress: encontrar elementos en la página**

// Por selector CSS
cy.get('.login-button');           // Clase
cy.get('#user-name');              // ID
cy.get('input[type="password"]');  // Atributo

// Por data-cy (RECOMENDADO)
cy.get('[data-cy=login-button]');

// Por texto
cy.contains('Iniciar sesión');
cy.contains('button', 'Login');

// Dentro de un elemento padre
cy.get('.login-box').find('input');

// Primero, último, N-ésimo
cy.get('.item').first();
cy.get('.item').last();
cy.get('.item').eq(2);  // índice 0

**Prioridad de selectores:**
1. data-cy → Ideal, no cambia con rediseños
2. #id → Bueno
3. [name="campo"] → OK
4. .clase → Puede ser frágil
5. div > span → MUY FRÁGIL, evitar`,

  p3w11d3: `**Acciones en Cypress:**

cy.get('#login-button').click();
cy.get('#user-name').type('standard_user');
cy.get('#password').type('secret_sauce');
cy.get('#search').clear().type('producto nuevo');
cy.get('select#country').select('Colombia');
cy.get('#terms').check();
cy.get('#terms').uncheck();
cy.get('[type="radio"]').check('opcion1');
cy.get('.lazy-element').scrollIntoView();
cy.get('.editable-text').dblclick();
cy.get('.element').rightclick();

// Teclado
cy.get('input').type('{enter}');
cy.get('input').type('{ctrl}a');

// Hover
cy.get('.menu-item').trigger('mouseover');`,

  p3w11d4: `**Assertions en Cypress:**

// should() — encadenado al elemento
cy.get('#btn').should('be.visible');
cy.get('#err').should('not.exist');
cy.get('h1').should('have.text', 'Productos');
cy.get('input').should('have.value', 'test@email.com');
cy.get('.badge').should('have.class', 'active');
cy.get('li').should('have.length', 6);

// Múltiples assertions
cy.get('.product')
  .should('be.visible')
  .and('have.class', 'inventory-item')
  .and('contain', 'Sauce Labs');

// URL y título
cy.url().should('include', '/inventory');
cy.url().should('eq', 'https://www.saucedemo.com/inventory.html');
cy.title().should('contain', 'Swag Labs');

// expect() para valores JS
const precio = 29.99;
expect(precio).to.be.a('number');
expect(precio).to.be.above(0);`,

  p3w11d5: `**Tests básicos para saucedemo.com:**

describe('Login', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('Login exitoso con usuario válido', () => {
    cy.get('#user-name').type('standard_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.url().should('include', '/inventory');
    cy.get('.app_logo').should('contain', 'Swag Labs');
  });

  it('Login fallido muestra mensaje de error', () => {
    cy.get('#user-name').type('wrong_user');
    cy.get('#password').type('wrong_pass');
    cy.get('#login-button').click();
    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain', 'Username and password do not match');
  });

  it('Usuario bloqueado no puede ingresar', () => {
    cy.get('#user-name').type('locked_out_user');
    cy.get('#password').type('secret_sauce');
    cy.get('#login-button').click();
    cy.get('[data-test="error"]').should('contain', 'locked out');
  });
});`,

  p3w12d1: `**Custom Commands** en cypress/support/commands.js:

// Login reutilizable
Cypress.Commands.add('login', (username, password) => {
  cy.visit('/');
  cy.get('#user-name').type(username);
  cy.get('#password').type(password || 'secret_sauce');
  cy.get('#login-button').click();
  cy.url().should('include', '/inventory');
});

// Login con usuario estándar por defecto
Cypress.Commands.add('loginDefault', () => {
  cy.login('standard_user');
});

// Agregar producto al carrito
Cypress.Commands.add('addToCart', (productName) => {
  cy.contains('.inventory-item', productName)
    .find('button')
    .click();
});

// Uso en tests:
beforeEach(() => {
  cy.loginDefault();  // Limpio y reutilizable
});`,

  p3w12d2: `**Page Object Model (POM)** en cypress/pages/LoginPage.js:

class LoginPage {
  // Selectores como getters
  get usernameInput() { return cy.get('#user-name'); }
  get passwordInput() { return cy.get('#password'); }
  get loginButton()   { return cy.get('#login-button'); }
  get errorMessage()  { return cy.get('[data-test="error"]'); }

  // Acciones
  visit() { cy.visit('/'); }

  login(username, password) {
    this.usernameInput.type(username);
    this.passwordInput.type(password);
    this.loginButton.click();
  }
}

export default new LoginPage();

// Uso en test:
import loginPage from '../pages/LoginPage';

describe('Login Tests', () => {
  it('Login exitoso', () => {
    loginPage.visit();
    loginPage.login('standard_user', 'secret_sauce');
    cy.url().should('include', '/inventory');
  });
});`,

  p3w12d3: `**Fixtures** son archivos JSON con datos de prueba en cypress/fixtures/:

// cypress/fixtures/users.json
{
  "validUser": {
    "username": "standard_user",
    "password": "secret_sauce"
  },
  "lockedUser": {
    "username": "locked_out_user",
    "password": "secret_sauce"
  }
}

// Uso en tests:
describe('Login con fixtures', () => {
  let users;

  before(() => {
    cy.fixture('users').then((data) => {
      users = data;
    });
  });

  it('Login con usuario válido', () => {
    cy.login(users.validUser.username, users.validUser.password);
    cy.url().should('include', '/inventory');
  });

  it('Usuario bloqueado no puede ingresar', () => {
    cy.login(users.lockedUser.username, users.lockedUser.password);
    cy.get('[data-test="error"]').should('be.visible');
  });
});`,

  p3w12d4: `**cy.intercept()** intercepta y controla las requests HTTP en tus tests:

// Verificar que se llama un endpoint
cy.intercept('GET', '/api/products').as('getProducts');
cy.visit('/inventory');
cy.wait('@getProducts').then((interception) => {
  expect(interception.response.statusCode).to.eq(200);
});

// Mockear respuesta
cy.intercept('GET', '/api/users', {
  statusCode: 200,
  body: [{ id: 1, name: 'Test User', email: 'test@test.com' }]
}).as('getUsers');

// Forzar error del servidor
cy.intercept('POST', '/api/login', {
  statusCode: 500,
  body: { error: 'Internal Server Error' }
});

// Modificar respuesta real
cy.intercept('GET', '/api/products', (req) => {
  req.reply((res) => {
    res.body.push({ id: 999, name: 'Producto Fake' });
  });
});

Esto es muy valioso para testear estados de error difíciles de reproducir en staging.`,

  p3w12d5: `**Proyecto de la semana — estructura profesional:**

cypress/
  e2e/
    login.cy.js       → 5 escenarios
    inventory.cy.js   → 5 escenarios
    cart.cy.js        → 5 escenarios
  fixtures/
    users.json
    products.json
  pages/
    LoginPage.js
    InventoryPage.js
    CartPage.js
  support/
    commands.js       → login(), addToCart(), etc.

Coverage mínimo:
- Login: happy path + 4 negativos
- Inventory: listar, filtrar, agregar al carrito
- Cart: ver, eliminar, verificar total, ir a checkout

Bonus: Agrega cy.intercept() para verificar que el inventario carga correctamente desde la API.`,

  p3w13d1: `**Variables de ambiente en Cypress:**

// cypress.config.js
module.exports = defineConfig({
  e2e: {
    baseUrl: process.env.BASE_URL || 'https://www.saucedemo.com',
    env: {
      apiUrl: process.env.API_URL || 'https://api.dev.com',
      adminUser: process.env.ADMIN_USER || 'admin',
    }
  }
});

// En tests:
const apiUrl = Cypress.env('apiUrl');
cy.request(apiUrl + '/health');

// Desde línea de comandos:
cypress run --env apiUrl=https://staging.api.com

NUNCA pongas contraseñas en el código. Usa:
- Variables del sistema operativo
- GitHub Secrets en CI/CD
- Archivo .env en el .gitignore`,

  p3w13d2: `**El anti-patrón:** cy.wait(5000) → NUNCA hagas esto.

**La forma correcta:** esperar por condiciones.

// Esperar que elemento desaparezca
cy.get('.loader', { timeout: 10000 }).should('not.exist');

// Esperar que aparezca
cy.get('.product-list', { timeout: 15000 }).should('be.visible');

// Esperar una request (LO MEJOR)
cy.intercept('GET', '/api/products').as('loadProducts');
cy.visit('/inventory');
cy.wait('@loadProducts');

// Timeout global en cypress.config.js
defaultCommandTimeout: 8000,
pageLoadTimeout: 30000,

// Retry-ability: Cypress reintenta assertions automáticamente
// NO necesitas cy.wait() para elementos que demoran en cargar
cy.get('.modal').should('be.visible');  // Reintenta hasta que aparezca`,

  p3w13d3: `**Reporte Mochawesome:**

npm install --save-dev mochawesome mochawesome-merge mochawesome-report-generator

// cypress.config.js
reporter: 'mochawesome',
reporterOptions: {
  reportDir: 'cypress/reports',
  overwrite: false,
  html: false,
  json: true,
},

// Generar reporte final (después de npx cypress run):
npx mochawesome-merge cypress/reports/*.json > merged.json
npx marge merged.json --reportDir reports --inline

**Screenshots automáticos:**
screenshotOnRunFailure: true  // en cypress.config.js
video: true

**Screenshot manual:**
cy.screenshot('nombre-descriptivo');`,

  p3w13d4: `**GitHub Actions para Cypress:**

# .github/workflows/cypress.yml
name: Cypress Tests

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  cypress-run:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
      - run: npm ci
      - uses: cypress-io/github-action@v6
        with:
          browser: chrome
          spec: cypress/e2e/**/*.cy.js
        env:
          BASE_URL: valor_del_secret
      - name: Subir screenshots si falla
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: cypress-screenshots
          path: cypress/screenshots`,

  p3w13d5: `**Sube tu proyecto a GitHub con CI/CD:**

1. Repositorio con tu suite de saucedemo
2. Agrega el workflow .yml de GitHub Actions
3. Configura secretos en GitHub Settings → Secrets and variables → Actions
4. Haz un push y verifica que los tests corren automáticamente
5. Rompe intencionalmente un test para ver el fail en el pipeline
6. Arréglalo y ve el pipeline verde de nuevo

El pipeline debe:
- Ejecutar en cada push a main
- Ejecutar en cada Pull Request
- Subir screenshots si hay fallas
- Mostrar badge de estado en README

Badge en README.md:
![Cypress Tests](https://github.com/TU_USUARIO/TU_REPO/workflows/Cypress%20Tests/badge.svg)`,

  p3w14d1: `**Proyecto Final Fase 3 — Suite Cypress E2E Profesional:**

App: saucedemo.com o OpenCart (opencart.abstracta.us)

ARQUITECTURA:
- Page Object Model completo
- Custom commands en commands.js
- Fixtures para todos los datos
- Variables de ambiente configuradas

COBERTURA (+30 escenarios):
- Login: válido, inválido, bloqueado, campos vacíos
- Inventory: listar, filtrar por precio/nombre, agregar al carrito
- Cart: múltiples productos, eliminar, verificar total
- Checkout: flujo completo de compra
- Negative cases: formularios inválidos, 404s

cy.intercept():
- Verificar que las APIs cargan correctamente
- Al menos 1 mock de respuesta de error

REPORTES Y CI:
- Mochawesome configurado
- GitHub Actions pipeline funcionando
- Badge verde en README

GITHUB:
- README profesional con arquitectura y instrucciones
- Screenshots de tests pasando
- Video de la suite ejecutando`,

  p4w15d1: `**Tipos de Performance Testing:**

- **Load Testing:** Carga normal esperada. ¿Funciona bien con 100 usuarios simultáneos?
- **Stress Testing:** Llevar al límite. ¿Cuándo empieza a fallar? ¿Se recupera?
- **Spike Testing:** Picos repentinos. De 10 a 500 usuarios en segundos.
- **Endurance/Soak Testing:** Carga sostenida por horas. ¿Hay memory leaks?

**Métricas clave:**
- **TPS / RPS:** Transacciones Por Segundo — mayor es mejor
- **Response Time:** Tiempo promedio de respuesta — menor es mejor
- **Percentil 90/95/99:** El X% de usuarios recibe respuesta en Y ms
- **Error Rate:** % de requests que fallan — debe ser 0% en load testing
- **Throughput:** Datos transferidos por segundo

**Criterio de aceptación ejemplo:**
- P95 menor a 2 segundos bajo carga de 100 usuarios
- Error rate menor al 1%
- TPS mayor a 50`,

  p4w15d2: `**Estructura básica de un Test Plan en JMeter:**

Test Plan
  Thread Group (usuarios virtuales)
    HTTP Request Sampler (la request)
    HTTP Header Manager (headers)
    CSV Data Set Config (datos)
    Constant Timer (think time)
    Listeners:
      View Results Tree (debug)
      Summary Report (estadísticas)
      Aggregate Report (métricas con percentiles)

**Thread Group — configuración para 50 usuarios en 30 segundos:**
- Number of Threads: 50
- Ramp-Up Period: 30 segundos
- Loop Count: 1

**HTTP Request Sampler:**
- Server Name: reqres.in
- Protocol: https
- Path: /api/users
- Method: GET`,

  p4w15d3: `**Listeners más importantes en JMeter:**

**Summary Report (el más importante):**
- Samples: Total de requests enviadas
- Average: Tiempo promedio de respuesta (ms)
- Min/Max: Tiempos mínimo y máximo
- Error%: Porcentaje de errores (debe ser 0%)
- Throughput: Requests por segundo

**Aggregate Report:**
- Percentil 90%: 90% de usuarios recibieron respuesta en menos de X ms
- Percentil 95%: El estándar más usado en la industria
- Percentil 99%: El peor caso de casi todos los usuarios
- Median: La mitad de las requests estuvieron por debajo

**Cómo leer los resultados:**
- Error% mayor al 1% → Problema crítico
- Average muy diferente al Median → Hay outliers (picos)
- P99 muy alto → Algunos usuarios sufren mucho
- Throughput inestable → El sistema no aguanta la carga`,

  p4w15d4: `**Configuración realista de una prueba de performance:**

NO pongas todos los usuarios de golpe. Los usuarios reales no llegan simultáneamente.

**Ramp-Up Period correcto:**
100 usuarios / 60 segundos = ~1.67 usuarios por segundo entrando

**Think Time — Constant Timer:**
Simula el tiempo que un usuario "piensa" entre acciones. Sin esto, la carga es irreal.
- Constant Timer: 2000ms entre requests
- Gaussian Random Timer: variación natural (más realista)

**Patrones de carga:**
1. Steady State: Carga constante por X minutos
2. Step Load: Incremento gradual (10→20→50→100 usuarios)
3. Spike: 10 usuarios → pico 200 → volver a 10

**IMPORTANTE:** View Results Tree está bien para debug pero NO uses en pruebas reales porque consume mucha memoria y afecta los resultados.`,

  p4w15d5: `**Primera prueba de carga completa:**

1. Configura Thread Group: 50 usuarios, ramp-up 30s, loop 1
2. HTTP Sampler: GET https://jsonplaceholder.typicode.com/posts
3. Constant Timer: 1000ms
4. Agrega Summary Report y Aggregate Report

Ejecuta y responde:
- ¿Cuál es el tiempo promedio de respuesta?
- ¿Hay errores?
- ¿Cuál es el throughput (req/s)?

Ahora cambia a 200 usuarios, ramp-up 60s:
- ¿Cambiaron las métricas?
- ¿Aumentaron los tiempos de respuesta?
- ¿Hay más errores?

Documenta los resultados:
| Usuarios | Avg (ms) | P95 (ms) | Error% | TPS |
|----------|----------|----------|--------|-----|
| 50       | ?        | ?        | ?      | ?   |
| 200      | ?        | ?        | ?      | ?   |`,

  p4w16d1: `Los extractores capturan valores de las respuestas para usarlos en requests posteriores.

**JSON Extractor (para APIs REST):**
- Reference Name: access_token
- JSON Path Expression: $.token
- Default Value: EXTRACTION_FAILED

Para respuesta: {"token": "QpwL5tpe83ilfN2"}

Uso en siguiente request:
Header Authorization: Bearer \${access_token}

**Regular Expression Extractor (para texto HTML):**
- Reference: order_id
- Expresión: "orderId":"(\\d+)"
- Template: $1$
- Match No: 1

**Debug Sampler:**
Agrega un Debug Sampler para ver las variables extraídas durante el debug. ELIMÍNALO en pruebas reales porque afecta el performance.`,

  p4w16d2: `**Assertions en JMeter:**

Response Assertion:
- Verificar status code: Response Code = 200
- Verificar texto: Contains "access_token"
- Verificar NO contiene: Does Not Contain "error"

JSON Assertion:
- JSON Path: $.users[0].id
- Expected Value: Not null

Duration Assertion:
- Maximum Duration (ms): 2000
- Si excede este tiempo → marca el request como FAIL

IMPORTANTE: Configura las assertions para que los errores funcionales se detecten durante el test de performance. Sin assertions, un test de carga que retorna 500 errors los contaría como éxito y distorsionaría tus métricas.`,

  p4w16d3: `**CSV Data Set Config** parametriza las pruebas con datos reales:

Crea users.csv:
email,password
eve.holt@reqres.in,cityslicka
charles.morris@reqres.in,pistol
peter.fields@reqres.in,fieldss

Configuración:
- Filename: ruta/al/users.csv
- Variable Names: email,password
- Delimiter: ,
- Recycle on EOF: True (vuelve al inicio cuando se acaban los datos)
- Stop thread on EOF: False
- Sharing Mode: All Threads

Uso en HTTP Sampler Body (JSON):
{
  "email": "\${email}",
  "password": "\${password}"
}

Cada usuario virtual tomará un par de credenciales diferente del CSV.`,

  p4w16d4: `**En producción SIEMPRE ejecuta JMeter en modo Non-GUI** porque la interfaz gráfica consume memoria y afecta los resultados.

Ejecución Non-GUI:
jmeter -n -t test_plan.jmx -l results.jtl

Con propiedades personalizadas:
jmeter -n -t test_plan.jmx -l results.jtl -Jusers=100 -Jduration=300

En el test plan, leer propiedades así:
\${__P(users, 10)}  → lee propiedad "users", default 10

Generar reporte HTML durante la prueba:
jmeter -n -t test.jmx -l results.jtl -e -o ./html-report

Generar reporte HTML después de la prueba:
jmeter -g results.jtl -o ./html-report

El reporte HTML incluye: gráficas de respuesta, percentiles, throughput, errores, y estadísticas completas. Es exactamente lo que le mostrarás al cliente.`,

  p4w16d5: `**Proyecto de la semana — test completo con CSV + extractores:**

Flujo a testear contra ReqRes.in:
1. POST /api/login con datos del CSV → extrae token
2. GET /api/users con token en header
3. POST /api/users para crear usuario con datos del CSV

Configuración:
- CSV con 5 pares de credenciales
- 50 usuarios, ramp-up 30s
- Think time 1s entre requests
- Response Assertion en cada request
- Duration Assertion: menor a 2000ms

Entregable:
1. Archivo .jmx subido a GitHub
2. Reporte HTML generado con -e -o flag
3. Screenshot del Summary Report
4. Documento Word/Google Docs con análisis de los resultados`,

  p4w17d1: `**Un reporte de performance profesional incluye:**

1. Executive Summary (para gerentes, sin tecnicismos):
   El sistema soporta hasta 150 usuarios con tiempos aceptables.
   A partir de 200 usuarios, los tiempos superan el criterio de aceptación.
   Semáforo: Verde = Aprobado / Amarillo = Con observaciones / Rojo = No aceptado

2. Métricas por escenario:
   | Escenario | Usuarios | Avg (ms) | P90 (ms) | P95 (ms) | Error% | TPS |

3. Gráficas:
   - Response Time over Time (¿se estabiliza o sigue subiendo?)
   - Throughput over Time (¿es estable?)
   - Error rate over Time

4. Análisis de cuellos de botella:
   "A partir de 150 usuarios, /api/checkout aumenta de 300ms a 3500ms"

5. Recomendaciones:
   "Implementar caché en /api/products"
   "Optimizar query SQL en módulo de reportes"`,

  p4w17d2: `**Síntomas de problemas de performance en las métricas:**

Response time aumenta linealmente con usuarios → Normal, esperado
Response time aumenta EXPONENCIALMENTE → Cuello de botella serio
Error rate mayor al 0% → Problema crítico bajo esta carga
Throughput DISMINUYE al aumentar usuarios → El servidor no escala

**Cómo reportar un defecto de performance:**
- Título: "Endpoint GET /api/reports excede 5s para 100 usuarios concurrentes"
- Tipo: Performance Bug
- Severidad: High
- Pasos: Ejecutar test plan adjunto (.jmx)
- Resultado actual: P95 = 6.2 segundos con 100 usuarios concurrentes
- Resultado esperado: P95 menor a 2 segundos (criterio de aceptación definido)
- Evidencia: Reporte HTML adjunto, archivo .jtl con resultados crudos`,

  p4w17d3: `**Proyecto final — 2 escenarios para ReqRes.in:**

Escenario 1: Load Test
- Objetivo: Verificar comportamiento con carga normal
- Usuarios: 50 concurrentes
- Duración: 5 minutos (usar Loop Count = -1 + Duration 300s)
- Criterio: Error% menor al 1%, P95 menor a 2000ms

Escenario 2: Stress Test
- Objetivo: Encontrar el punto de quiebre
- Usuarios: Incremento gradual 50→100→200→300
- Cada nivel: 2 minutos
- Criterio: Identificar en qué nivel aumentan los errores

Reporte ejecutivo a entregar:
- 1 página de resumen ejecutivo con semáforo
- Tabla de resultados por escenario
- 2-3 gráficas del reporte HTML
- Conclusiones y recomendaciones técnicas

Sube a GitHub: .jmx + reporte HTML + documento Word/PDF`,

  p4w17d4: `**Proyecto Final Fase 4 — Plan completo de Performance Testing:**

API: Petstore Swagger o API propia

ENTREGABLES:

1. Plan de Pruebas de Performance (documento):
   - Objetivos y alcance de las pruebas
   - Criterios de aceptación definidos
   - Estrategia de pruebas
   - Datos de prueba utilizados
   - Descripción del ambiente de pruebas

2. 3 Test Plans JMeter (.jmx):
   - Smoke Test: 5 usuarios, verificar que todo funciona
   - Load Test: 100 usuarios, 5 minutos
   - Stress Test: Incremento 50→200→500 usuarios

3. Reportes HTML de cada escenario

4. Documento de análisis con conclusiones y defectos encontrados

5. GitHub:
   - README con cómo ejecutar los tests
   - Reportes HTML en carpeta /reports`,

  p5w18d1: `**Pipeline QA completo con Karate + Cypress:**

name: Full QA Suite

on:
  push:
    branches: [main]
  schedule:
    - cron: '0 2 * * *'  # Nightly a las 2am

jobs:
  api-tests:
    name: API Tests (Karate)
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with: { java-version: '17' }
      - run: mvn test -Dkarate.env=staging
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: karate-reports
          path: target/karate-reports

  web-tests:
    name: Web Tests (Cypress)
    runs-on: ubuntu-latest
    needs: api-tests   # Espera que pasen las API tests
    steps:
      - uses: actions/checkout@v4
      - uses: cypress-io/github-action@v6
        with:
          spec: cypress/e2e/smoke/**`,

  p5w18d2: `**Cuándo ejecutar cada tipo de suite:**

SMOKE (5-15 minutos):
- CUÁNDO: En cada deploy/build
- QUÉ: Solo las funcionalidades críticas del negocio
- OBJETIVO: ¿Está el sistema up? ¿Funciona lo básico?
- TAG: @smoke

REGRESSION (30-120 minutos):
- CUÁNDO: Antes de cada release, nightly builds
- QUÉ: Suite completa de todos los tests
- OBJETIVO: ¿El nuevo código rompió algo existente?
- TAG: @regression

SANITY (10-20 minutos):
- CUÁNDO: Después de un fix específico
- QUÉ: Solo el área afectada por el cambio
- OBJETIVO: ¿El fix funcionó sin romper lo adyacente?

Estrategia en pipeline:
1. Push → Smoke automático (5 min)
2. PR → Regression automático (1 hora)
3. Release → Smoke + Regression + Performance`,

  p5w18d3: `**README profesional para tu repositorio de automatización:**

# API Test Suite — Karate Framework

![Tests](badge_url) ![Java](badge_url) ![Coverage](badge_url)

## Descripción
Suite de automatización de APIs para [nombre del proyecto]
usando Karate Framework con OAuth2, data-driven testing y CI/CD.

## Tecnologías
Java 17 | Karate 1.4 | JUnit 5 | Maven | GitHub Actions

## Cómo ejecutar
npm install (o mvn install)
npm test (o mvn test)

Para smoke tests:
mvn test -Dkarate.options="--tags @smoke"

Para staging:
mvn test -Dkarate.env=staging

## Reporte
Abrir target/karate-reports/karate-summary.html

## Estructura del proyecto
[árbol de carpetas]

## Cobertura
[tabla: módulo, cantidad de tests, tipos cubiertos]

Genera badges en: https://shields.io`,

  p5w18d4: `**Organiza tu portfolio en GitHub:**

github.com/TU_USUARIO/
  karate-api-suite       → Framework Karate completo
  cypress-web-suite      → Suite Cypress con POM
  jmeter-performance     → Tests de performance
  qa-portfolio           → README principal con links a todo

qa-portfolio/README.md:
# Santiago — QA Automation Engineer

## Skills
Manual Testing | API Automation (Karate) | Web Automation (Cypress) | Performance (JMeter)

## Proyectos
| Proyecto     | Tech       | Descripción                   |
|--------------|------------|-------------------------------|
| API Suite    | Karate/Java| 40+ tests API con OAuth2      |
| Web Suite    | Cypress/JS | E2E saucedemo con CI/CD       |
| Performance  | JMeter     | Load + Stress testing         |

Cada repo debe tener:
- README con instrucciones claras
- Screenshot del reporte corriendo
- Badge de GitHub Actions verde`,

  p5w18d5: `**Buenas prácticas de configuración en automatización:**

1. NUNCA hardcodees URLs, contraseñas o tokens en el código
2. USA archivos de configuración por ambiente
3. Las variables sensibles van en variables de sistema o CI/CD

Para Karate: karate-config.js con karate.env
Para Cypress: cypress.config.js con process.env
Para Newman: variables de entorno del sistema exportadas
Para JMeter: propiedades con -D o archivo user.properties

En GitHub Actions → Settings → Secrets and variables:
BASE_URL_STAGING, API_KEY, CLIENT_SECRET

Esto demuestra madurez profesional. Es la diferencia entre un QA Jr que tiene todo hardcodeado y un Semi/Senior que tiene configuración de nivel producción.`,

  p5w19d1: `**LinkedIn optimizado para QA Automation:**

HEADLINE (lo más importante):
QA Automation Engineer | Cypress | Karate | JMeter | API Testing

ABOUT (primeras 3 líneas visibles sin expandir):
"QA Automation Engineer con experiencia en diseño e implementación de frameworks de pruebas. Especializado en API automation con Karate, Web automation con Cypress y Performance testing con JMeter. Construyo pipelines CI/CD con GitHub Actions para garantizar calidad continua."

SKILLS a agregar:
Software Testing, Test Automation, API Testing, Cypress, Karate Framework, JMeter, JavaScript, Java, SQL, Git, GitHub Actions, CI/CD, Agile, Scrum

FOTO: Profesional, buena luz, fondo neutro. Aumenta la visibilidad 14x según LinkedIn.

PROYECTOS: Agrega tus 3 proyectos de GitHub con links directos.

CONECTA CON: Reclutadores de tech en Colombia, QA Engineers Senior, comunidades de testing.`,

  p5w19d2: `**CV QA sin experiencia laboral — cómo hacerlo:**

La trampa: "No tengo experiencia". La solución: TUS PROYECTOS SON EXPERIENCIA.

ESTRUCTURA DEL CV:
1. Header: Nombre, email, LinkedIn, GitHub, ciudad
2. Perfil Profesional (3 líneas)
3. PROYECTOS (esta sección ES tu experiencia)
4. Skills técnicos
5. Formación y Cursos

CÓMO DESCRIBIR UN PROYECTO:
Suite Karate — API Automation Framework (2024)
- Desarrollé framework Karate con +40 escenarios para API PetStore
- Implementé autenticación OAuth2, data-driven testing y reporte HTML
- Integré pipeline CI/CD con GitHub Actions para ejecución automática
- Tecnologías: Java 17, Karate 1.4, Maven, JUnit5

FORMATO:
- 1 página máxima
- PDF siempre
- Sin foto es aceptable en Colombia
- Usa Canva para hacerlo visualmente atractivo`,

  p5w19d3: `**Preguntas frecuentes de entrevista QA y cómo responderlas:**

"¿Qué harías si los requisitos no están claros?"
→ "Primero aclaro con el Product Owner. Si no está disponible, documento mis suposiciones y las marco en los test cases para revisión posterior."

"¿Cómo priorizas cuando el tiempo es limitado?"
→ "Aplico risk-based testing: identifico los módulos de mayor impacto de negocio y mayor riesgo técnico, y los pruebo primero."

"¿Qué es un test flaky y cómo lo manejarías?"
→ "Falla intermitentemente sin cambios en código. Causas comunes: timeouts insuficientes, dependencia de orden, datos no controlados. Lo marco con @flaky, investigo la causa raíz y lo arreglo."

"¿Por qué Karate sobre RestAssured?"
→ "Karate tiene un DSL legible con Gherkin y assertions muy potentes como match y schema validation. No requiere tanto código Java, facilita la colaboración con el equipo."

"¿Cuándo NO automatizar?"
→ "Tests exploratorios, UI que cambia frecuentemente, tests de usabilidad, tests que se ejecutan una sola vez."`,

  p5w19d4: `**Simula una entrevista técnica de 1 hora:**

Parte 1 — Conceptual (20 min):
1. Explica la pirámide de testing
2. ¿Cuándo automatizar y cuándo no?
3. ¿Qué es el POM pattern?
4. Diferencia entre cy.intercept() y cy.wait()
5. ¿Cómo manejas datos sensibles en automatización?

Parte 2 — Coding en vivo (30 min):
Te dan una API pública y 20 minutos para escribir 5 tests automatizados en Karate o Cypress SIN mirar tus proyectos anteriores.

Practica ahora: Pon un timer, abre un proyecto nuevo y automatiza reqres.in sin ayuda.

Parte 3 — Situacional (10 min):
"Cuéntame de un bug difícil que encontraste"
"¿Cómo trabajarías en equipo con los devs?"

Las empresas colombianas valoran mucho poder ver tu GitHub. Asegúrate de que tus repos sean públicos antes de aplicar.`,

  p5w19d5: `**Dónde buscar trabajo QA en Colombia:**

PORTALES:
- LinkedIn → Filtrar: "QA Automation" + Colombia / Remoto
- Computrabajo.com.co
- GetOnBoard.com (startups LatAm, muy bueno)
- Torre.ai (excelente para tech)
- Elempleo.com

EMPRESAS QUE CONTRATAN QA EN COLOMBIA:
- SoftwareONE, Pragma, PSL Corp
- Globant, Endava, Perficient
- Startups fintech: Bancolombia Digital, Nequi
- Empresas de outsourcing tech

CÓMO APLICAR CON FUERZA:
1. Personaliza el mensaje de LinkedIn (no uses el default)
2. Menciona tu GitHub en cada aplicación
3. Aplica aunque no tengas TODOS los requisitos (60-70% es suficiente)
4. Haz seguimiento a los 3-5 días si no hay respuesta

COMUNIDADES PARA NETWORKING:
- Ministry of Testing (meetups virtuales)
- QA en Español (Slack)
- Meetup.com → Grupos de testing en Medellín`,

  p5w20d1: `PROYECTO INTEGRADOR FINAL — Este es tu proyecto estrella de portfolio.

Elige una app pública compleja:
- The Internet: https://the-internet.herokuapp.com
- OpenCart: http://opencart.abstracta.us

LO QUE DEBES CREAR:

1. Plan de Pruebas (documento):
   - Alcance, estrategia, criterios de entrada/salida
   - Matriz de riesgos
   - Estimación de tiempo

2. Testing Manual:
   - 30+ casos de prueba documentados
   - 5+ bug reports con evidencia real

3. Automatización API (Karate):
   - 30+ escenarios, OAuth2, data-driven
   - GitHub Actions pipeline funcionando

4. Automatización Web (Cypress):
   - 20+ escenarios E2E con POM y fixtures
   - GitHub Actions pipeline funcionando

5. Performance (JMeter):
   - Load test + Stress test
   - Reporte HTML + análisis ejecutivo

TODO en UN mono-repositorio con README principal que explica todo, pipelines en .github/workflows/ y badges de cada suite.

ESTE es el proyecto que mostrarás en todas las entrevistas.`,
};

// ─── DATA ──────────────────────────────────────────────────────────────────────

const PHASES = [
  {
    id: 1, emoji: "🧠", title: "FASE 1", subtitle: "Fundamentos & Testing Manual",
    duration: "Semanas 1–4", color: "#00FF87", bg: "rgba(0,255,135,0.08)",
    salary: "Pasantía / Jr (~$1.5M–2.5M COP)",
    goal: "Al terminar esta fase podrás escribir casos de prueba profesionales, reportar bugs correctamente, entender APIs básicas y usar Git. Este es el fundamento de todo.",
    tools: [
      { name: "Jira / Trello", icon: "📋", desc: "Gestión de bugs", link: "https://trello.com" },
      { name: "Postman", icon: "📮", desc: "Testing de APIs", link: "https://postman.com" },
      { name: "Git + GitHub", icon: "🗂️", desc: "Control de versiones", link: "https://github.com" },
      { name: "Chrome DevTools", icon: "🔧", desc: "Inspeccionar red y consola", link: "https://developer.chrome.com/docs/devtools" },
      { name: "The-Internet", icon: "🌐", desc: "App de práctica QA", link: "https://the-internet.herokuapp.com" },
    ],
    weeks: [
      {
        week: "Semana 1", title: "¿Qué es QA? Mentalidad y conceptos base",
        days: [
          { day: "LUN", topic: "QA vs QC vs Testing — diferencias clave", time: "3h", diff: 1, tKey: "p1w1d1", resources: [{ label: "QA vs QC vs Testing (Guru99)", link: "https://www.guru99.com/difference-between-quality-assurance-vs-quality-control.html" }, { label: "Glosario ISTQB oficial", link: "https://glossary.istqb.org" }] },
          { day: "MAR", topic: "SDLC y el rol del QA en cada etapa", time: "3h", diff: 1, tKey: "p1w1d2", resources: [{ label: "Scrum Guide oficial (gratis)", link: "https://scrumguides.org/scrum-guide.html" }, { label: "Agile Manifesto", link: "https://agilemanifesto.org" }] },
          { day: "MIÉ", topic: "Tipos de pruebas: funcional, no funcional, regresión, humo", time: "3h", diff: 1, tKey: "p1w1d3", resources: [{ label: "Tipos de testing completo (Guru99)", link: "https://www.guru99.com/types-of-software-testing.html" }] },
          { day: "JUE", topic: "Pirámide de testing y niveles de prueba", time: "3h", diff: 2, tKey: "p1w1d4", resources: [{ label: "Pirámide de testing (Martin Fowler)", link: "https://martinfowler.com/articles/practical-test-pyramid.html" }] },
          { day: "VIE", topic: "PRÁCTICA: Analiza Amazon e identifica casos de prueba", time: "3h", diff: 1, tKey: "p1w1d5", resources: [{ label: "saucedemo.com (app de práctica)", link: "https://www.saucedemo.com" }, { label: "Cómo escribir test cases (Guru99)", link: "https://www.guru99.com/test-case.html" }] },
        ]
      },
      {
        week: "Semana 2", title: "Casos de Prueba y Gestión de Bugs",
        days: [
          { day: "LUN", topic: "Cómo escribir casos de prueba profesionales", time: "3h", diff: 1, tKey: "p1w2d1", resources: [{ label: "Ejemplos de test cases reales (Guru99)", link: "https://www.guru99.com/test-case.html" }] },
          { day: "MAR", topic: "Técnicas: partición de equivalencia y valores límite", time: "3h", diff: 2, tKey: "p1w2d2", resources: [{ label: "Partición equivalencia con ejemplos", link: "https://www.guru99.com/equivalence-partitioning-boundary-value-analysis.html" }] },
          { day: "MIÉ", topic: "Cómo reportar un bug que el dev no pueda ignorar", time: "3h", diff: 1, tKey: "p1w2d3", resources: [{ label: "Cómo reportar bugs con ejemplos", link: "https://www.guru99.com/how-to-write-a-bug-report.html" }, { label: "Jira gratis para practicar", link: "https://www.atlassian.com/software/jira/free" }] },
          { day: "JUE", topic: "PRÁCTICA: 20 casos de prueba para un módulo de login", time: "3h", diff: 1, tKey: "p1w2d4", resources: [{ label: "saucedemo.com", link: "https://www.saucedemo.com" }] },
          { day: "VIE", topic: "PRÁCTICA: Reporta 5 bugs reales con evidencia", time: "3h", diff: 2, tKey: "p1w2d5", resources: [{ label: "App de práctica QA", link: "https://the-internet.herokuapp.com" }, { label: "Loom para grabar pantalla (gratis)", link: "https://loom.com" }] },
        ]
      },
      {
        week: "Semana 3", title: "HTTP, REST APIs y Postman",
        days: [
          { day: "LUN", topic: "HTTP: métodos, status codes y cabeceras", time: "3h", diff: 2, tKey: "p1w3d1", resources: [{ label: "HTTP Status Codes visual", link: "https://httpstatuses.com" }, { label: "MDN HTTP Methods", link: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods" }] },
          { day: "MAR", topic: "¿Qué es una API REST? JSON, endpoints y autenticación", time: "3h", diff: 2, tKey: "p1w3d2", resources: [{ label: "REST API Tutorial", link: "https://restfulapi.net" }, { label: "JSONPlaceholder (API gratis para practicar)", link: "https://jsonplaceholder.typicode.com" }, { label: "JWT.io (decodifica tokens)", link: "https://jwt.io" }] },
          { day: "MIÉ", topic: "Postman: instalar y crear tu primera colección", time: "3h", diff: 1, tKey: "p1w3d3", resources: [{ label: "Postman Download (gratis)", link: "https://postman.com/downloads" }, { label: "Postman Learning Center", link: "https://learning.postman.com" }] },
          { day: "JUE", topic: "Postman: variables, pre-request scripts y tests", time: "3h", diff: 2, tKey: "p1w3d4", resources: [{ label: "Postman Tests Tutorial", link: "https://learning.postman.com/docs/writing-scripts/test-scripts" }, { label: "Chai Assertions Reference", link: "https://www.chaijs.com/api/bdd" }] },
          { day: "VIE", topic: "PRÁCTICA: Colección Postman completa con tests automáticos", time: "3h", diff: 2, tKey: "p1w3d5", resources: [{ label: "ReqRes API (gratis, sin auth)", link: "https://reqres.in" }] },
        ]
      },
      {
        week: "Semana 4", title: "Git, SQL y Cierre de Fase 1",
        days: [
          { day: "LUN", topic: "Git: control de versiones que todo QA debe saber", time: "3h", diff: 2, tKey: "p1w4d1", resources: [{ label: "Learn Git Branching (interactivo)", link: "https://learngitbranching.js.org/?locale=es_ES" }, { label: "Pro Git (gratis online en español)", link: "https://git-scm.com/book/es/v2" }] },
          { day: "MAR", topic: "SQL básico: el QA valida datos en base de datos", time: "3h", diff: 2, tKey: "p1w4d2", resources: [{ label: "SQLZoo (practica SQL online, gratis)", link: "https://sqlzoo.net" }, { label: "W3Schools SQL Tutorial", link: "https://www.w3schools.com/sql" }] },
          { day: "MIÉ", topic: "Chrome DevTools para QA: Network, Console y Application", time: "3h", diff: 2, tKey: "p1w4d3", resources: [{ label: "Chrome DevTools Docs", link: "https://developer.chrome.com/docs/devtools" }] },
          { day: "JUE", topic: "PRÁCTICA: DevTools + interceptar APIs reales", time: "3h", diff: 2, tKey: "p1w4d4", resources: [{ label: "reqres.in API visual", link: "https://reqres.in" }, { label: "saucedemo.com para practicar", link: "https://www.saucedemo.com" }] },
          { day: "VIE", topic: "CIERRE FASE 1: Portfolio en GitHub + autoevaluación", time: "3h", diff: 1, tKey: "p1w4d5", resources: [{ label: "GitHub (crea tu cuenta)", link: "https://github.com" }, { label: "README.so (generador de README)", link: "https://readme.so/es" }] },
        ]
      },
    ]
  },
  {
    id: 2, emoji: "⚡", title: "FASE 2", subtitle: "Automatización API con Postman & Karate",
    duration: "Semanas 5–9", color: "#60A5FA", bg: "rgba(96,165,250,0.08)",
    salary: "Jr / Semi (~$2.5M–4M COP)",
    goal: "Al terminar esta fase tendrás un framework Karate profesional con OAuth2, data-driven testing y reportes HTML. Podrás automatizar cualquier API REST desde cero.",
    tools: [
      { name: "IntelliJ IDEA", icon: "💡", desc: "IDE para Java/Karate", link: "https://jetbrains.com/idea/download" },
      { name: "Java JDK 17", icon: "☕", desc: "Lenguaje base de Karate", link: "https://adoptium.net" },
      { name: "Maven", icon: "📦", desc: "Gestión de dependencias", link: "https://maven.apache.org" },
      { name: "Karate Framework", icon: "🥋", desc: "Automatización API", link: "https://karatelabs.github.io/karate" },
      { name: "Newman", icon: "🖥️", desc: "Postman en línea de comandos", link: "https://www.npmjs.com/package/newman" },
    ],
    weeks: [
      {
        week: "Semana 5", title: "Postman Avanzado + Newman CLI",
        days: [
          { day: "LUN", topic: "Tests automáticos en Postman: pm.test() y pm.expect()", time: "3h", diff: 2, tKey: "p2w5d1", resources: [{ label: "Postman Testing Docs", link: "https://learning.postman.com/docs/writing-scripts/test-scripts" }, { label: "Chai BDD Assertions", link: "https://www.chaijs.com/api/bdd" }] },
          { day: "MAR", topic: "Data-driven testing con CSV en Postman Collection Runner", time: "3h", diff: 3, tKey: "p2w5d2", resources: [{ label: "Data-driven Postman oficial", link: "https://learning.postman.com/docs/collections/running-collections/working-with-data-files" }] },
          { day: "MIÉ", topic: "Newman: ejecutar colecciones desde la consola", time: "3h", diff: 2, tKey: "p2w5d3", resources: [{ label: "Newman npm package", link: "https://www.npmjs.com/package/newman" }, { label: "newman-reporter-htmlextra", link: "https://www.npmjs.com/package/newman-reporter-htmlextra" }] },
          { day: "JUE", topic: "Flujos de autenticación: guardar y reusar tokens", time: "3h", diff: 3, tKey: "p2w5d4", resources: [{ label: "Auth en Postman", link: "https://learning.postman.com/docs/sending-requests/authorization/authorization" }, { label: "ReqRes login endpoint", link: "https://reqres.in/#cons-login" }] },
          { day: "VIE", topic: "PRÁCTICA: Suite completa 30 tests + reporte HTML con Newman", time: "3h", diff: 3, tKey: "p2w5d5", resources: [{ label: "ReqRes.in API", link: "https://reqres.in" }] },
        ]
      },
      {
        week: "Semana 6", title: "Java & Maven — Fundamentos para Karate",
        days: [
          { day: "LUN", topic: "Java: variables, tipos y estructuras de control", time: "3h", diff: 2, tKey: "p2w6d1", resources: [{ label: "Java tutorial (Programiz)", link: "https://www.programiz.com/java-programming" }] },
          { day: "MAR", topic: "Clases, métodos y el ciclo de vida de Maven", time: "3h", diff: 2, tKey: "p2w6d2", resources: [{ label: "Maven in 5 minutes", link: "https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html" }] },
          { day: "MIÉ", topic: "Instalar y configurar IntelliJ + JDK 17", time: "3h", diff: 1, tKey: "p2w6d3", resources: [{ label: "Adoptium JDK 17 (gratis)", link: "https://adoptium.net" }, { label: "IntelliJ Community (gratis)", link: "https://www.jetbrains.com/idea/download" }] },
          { day: "JUE", topic: "Gherkin: el lenguaje BDD de los tests en Karate", time: "3h", diff: 1, tKey: "p2w6d4", resources: [{ label: "Karate Documentation", link: "https://karatelabs.github.io/karate" }, { label: "Gherkin Reference", link: "https://cucumber.io/docs/gherkin/reference" }] },
          { day: "VIE", topic: "PRÁCTICA: Primer proyecto Maven con Karate corriendo", time: "3h", diff: 2, tKey: "p2w6d5", resources: [{ label: "Karate Quickstart GitHub", link: "https://github.com/karatelabs/karate-quickstart" }] },
        ]
      },
      {
        week: "Semana 7", title: "Karate Framework — Core",
        days: [
          { day: "LUN", topic: "Requests GET y POST con validaciones en Karate", time: "3h", diff: 2, tKey: "p2w7d1", resources: [{ label: "Karate HTTP Reference", link: "https://karatelabs.github.io/karate/#http" }] },
          { day: "MAR", topic: "Match: el corazón de las validaciones en Karate", time: "3h", diff: 3, tKey: "p2w7d2", resources: [{ label: "Karate Match Docs", link: "https://karatelabs.github.io/karate/#match" }] },
          { day: "MIÉ", topic: "Variables, Background y reutilización en Karate", time: "3h", diff: 2, tKey: "p2w7d3", resources: [{ label: "Karate Variables", link: "https://karatelabs.github.io/karate/#def" }] },
          { day: "JUE", topic: "Scenario Outline: data-driven testing en Karate", time: "3h", diff: 3, tKey: "p2w7d4", resources: [{ label: "Karate Data Driven", link: "https://karatelabs.github.io/karate/#data-driven-tests" }] },
          { day: "VIE", topic: "PRÁCTICA: Suite de 15 tests con todas las técnicas", time: "3h", diff: 3, tKey: "p2w7d5", resources: [{ label: "Swagger PetStore API", link: "https://petstore.swagger.io" }] },
        ]
      },
      {
        week: "Semana 8", title: "Karate Avanzado + OAuth2",
        days: [
          { day: "LUN", topic: "callSingle y autenticación OAuth2 en Karate", time: "3h", diff: 4, tKey: "p2w8d1", resources: [{ label: "Karate callSingle Docs", link: "https://karatelabs.github.io/karate/#callsingle" }] },
          { day: "MAR", topic: "Configuración por ambientes: dev, staging, prod", time: "3h", diff: 3, tKey: "p2w8d2", resources: [{ label: "Karate config.js", link: "https://karatelabs.github.io/karate/#configuration" }] },
          { day: "MIÉ", topic: "Reportes y runner paralelo en Karate", time: "3h", diff: 2, tKey: "p2w8d3", resources: [{ label: "Karate Parallel Runner", link: "https://karatelabs.github.io/karate/#parallel-execution" }] },
          { day: "JUE", topic: "Tags, filtros y ejecución selectiva de tests", time: "3h", diff: 2, tKey: "p2w8d4", resources: [{ label: "Karate Tags", link: "https://karatelabs.github.io/karate/#tags" }] },
          { day: "VIE", topic: "PRÁCTICA: Framework Karate con OAuth2 + data-driven + reportes", time: "3h", diff: 4, tKey: "p2w8d5", resources: [{ label: "Karate Examples en GitHub", link: "https://github.com/karatelabs/karate" }] },
        ]
      },
      {
        week: "Semana 9", title: "PROYECTO FINAL APIs",
        days: [
          { day: "LUN–VIE", topic: "PROYECTO: Framework Karate profesional completo (40+ escenarios)", time: "15h", diff: 4, tKey: "p2w9d1", resources: [{ label: "Swagger PetStore", link: "https://petstore.swagger.io" }, { label: "GitHub Actions for Java", link: "https://docs.github.com/en/actions/automating-builds-and-tests/building-and-testing-java-with-maven" }] },
        ]
      },
    ]
  },
  {
    id: 3, emoji: "🌐", title: "FASE 3", subtitle: "Automatización Web con Cypress",
    duration: "Semanas 10–14", color: "#F59E0B", bg: "rgba(245,158,11,0.08)",
    salary: "Semi / Senior (~$4M–7M COP)",
    goal: "Al terminar esta fase tendrás un framework Cypress con POM, data-driven, intercept de APIs y pipeline CI/CD. Podrás automatizar cualquier aplicación web.",
    tools: [
      { name: "Node.js + npm", icon: "📗", desc: "Runtime de JavaScript", link: "https://nodejs.org" },
      { name: "VS Code", icon: "💙", desc: "IDE para JavaScript", link: "https://code.visualstudio.com" },
      { name: "Cypress", icon: "🌲", desc: "Automatización web", link: "https://cypress.io" },
      { name: "SauceDemo", icon: "🛒", desc: "App de práctica", link: "https://saucedemo.com" },
      { name: "Mochawesome", icon: "📊", desc: "Reportes para Cypress", link: "https://www.npmjs.com/package/mochawesome" },
    ],
    weeks: [
      {
        week: "Semana 10", title: "JavaScript Esencial para Cypress",
        days: [
          { day: "LUN", topic: "JS: variables, tipos, arrays y objetos", time: "3h", diff: 2, tKey: "p3w10d1", resources: [{ label: "javascript.info (mejor recurso JS gratuito)", link: "https://javascript.info" }] },
          { day: "MAR", topic: "Funciones, arrow functions y métodos de arrays", time: "3h", diff: 2, tKey: "p3w10d2", resources: [{ label: "Array methods (javascript.info)", link: "https://javascript.info/array-methods" }] },
          { day: "MIÉ", topic: "Promesas, async/await y asincronía en JS", time: "3h", diff: 3, tKey: "p3w10d3", resources: [{ label: "Async/Await (javascript.info)", link: "https://javascript.info/async-await" }] },
          { day: "JUE", topic: "Node.js, npm y configuración de proyecto JS", time: "3h", diff: 1, tKey: "p3w10d4", resources: [{ label: "Node.js Download", link: "https://nodejs.org" }] },
          { day: "VIE", topic: "PRÁCTICA: 20 ejercicios de JavaScript para QA", time: "3h", diff: 2, tKey: "p3w10d5", resources: [{ label: "Exercism.io - Ejercicios JS", link: "https://exercism.org/tracks/javascript" }, { label: "PlayCode (JS online sin instalar)", link: "https://playcode.io" }] },
        ]
      },
      {
        week: "Semana 11", title: "Cypress: primeros tests",
        days: [
          { day: "LUN", topic: "Instalar Cypress y entender la estructura", time: "3h", diff: 1, tKey: "p3w11d1", resources: [{ label: "Cypress Installation Docs", link: "https://docs.cypress.io/guides/getting-started/installing-cypress" }] },
          { day: "MAR", topic: "Selectores: cy.get(), contains(), find()", time: "3h", diff: 2, tKey: "p3w11d2", resources: [{ label: "Cypress Selectors", link: "https://docs.cypress.io/guides/core-concepts/cypress-app#Selector-Playground" }, { label: "Best Practices", link: "https://docs.cypress.io/guides/references/best-practices#Selecting-Elements" }] },
          { day: "MIÉ", topic: "Acciones: click, type, select, check, scroll", time: "3h", diff: 1, tKey: "p3w11d3", resources: [{ label: "Cypress Actions Docs", link: "https://docs.cypress.io/api/commands/click" }] },
          { day: "JUE", topic: "Assertions: should() y expect() con Chai", time: "3h", diff: 2, tKey: "p3w11d4", resources: [{ label: "Cypress Assertions", link: "https://docs.cypress.io/guides/references/assertions" }, { label: "Chai Assertion Reference", link: "https://www.chaijs.com/api/bdd" }] },
          { day: "VIE", topic: "PRÁCTICA: Automatiza saucedemo.com completo", time: "3h", diff: 2, tKey: "p3w11d5", resources: [{ label: "saucedemo.com", link: "https://www.saucedemo.com" }, { label: "Cypress Examples", link: "https://github.com/cypress-io/cypress-example-kitchensink" }] },
        ]
      },
      {
        week: "Semana 12", title: "Cypress — Patrones Profesionales",
        days: [
          { day: "LUN", topic: "Custom commands: reutiliza código como un pro", time: "3h", diff: 2, tKey: "p3w12d1", resources: [{ label: "Custom Commands Cypress Docs", link: "https://docs.cypress.io/api/cypress-api/custom-commands" }] },
          { day: "MAR", topic: "Page Object Model (POM) en Cypress", time: "3h", diff: 3, tKey: "p3w12d2", resources: [{ label: "POM with Cypress (BrowserStack)", link: "https://www.browserstack.com/guide/page-object-model-in-cypress" }] },
          { day: "MIÉ", topic: "Fixtures: datos de prueba externos en JSON", time: "3h", diff: 2, tKey: "p3w12d3", resources: [{ label: "Cypress Fixtures Docs", link: "https://docs.cypress.io/api/commands/fixture" }] },
          { day: "JUE", topic: "cy.intercept(): mockea y verifica APIs en tests UI", time: "3h", diff: 3, tKey: "p3w12d4", resources: [{ label: "cy.intercept() Docs", link: "https://docs.cypress.io/api/commands/intercept" }] },
          { day: "VIE", topic: "PRÁCTICA: Suite POM + fixtures + intercept en saucedemo", time: "3h", diff: 3, tKey: "p3w12d5", resources: [{ label: "saucedemo.com", link: "https://www.saucedemo.com" }] },
        ]
      },
      {
        week: "Semana 13", title: "Cypress — CI/CD y Reportes",
        days: [
          { day: "LUN", topic: "Variables de entorno y múltiples ambientes", time: "3h", diff: 2, tKey: "p3w13d1", resources: [{ label: "Cypress Env Variables Docs", link: "https://docs.cypress.io/guides/guides/environment-variables" }] },
          { day: "MAR", topic: "Manejo de waits y timing correctamente", time: "3h", diff: 3, tKey: "p3w13d2", resources: [{ label: "Cypress Retry-ability", link: "https://docs.cypress.io/guides/core-concepts/retry-ability" }] },
          { day: "MIÉ", topic: "Screenshots, videos y reporte Mochawesome", time: "3h", diff: 2, tKey: "p3w13d3", resources: [{ label: "Mochawesome npm", link: "https://www.npmjs.com/package/mochawesome" }, { label: "Cypress Screenshots Docs", link: "https://docs.cypress.io/guides/guides/screenshots-and-videos" }] },
          { day: "JUE", topic: "GitHub Actions: pipeline CI/CD para Cypress", time: "3h", diff: 3, tKey: "p3w13d4", resources: [{ label: "Cypress GitHub Action", link: "https://github.com/cypress-io/github-action" }] },
          { day: "VIE", topic: "PRÁCTICA: Pipeline completo CI/CD con Cypress", time: "3h", diff: 3, tKey: "p3w13d5", resources: [{ label: "GitHub Actions Cypress Tutorial", link: "https://docs.cypress.io/guides/continuous-integration/github-actions" }] },
        ]
      },
      {
        week: "Semana 14", title: "PROYECTO FINAL WEB",
        days: [
          { day: "LUN–VIE", topic: "PROYECTO: Suite Cypress E2E profesional completa (+30 escenarios)", time: "15h", diff: 4, tKey: "p3w14d1", resources: [{ label: "saucedemo.com", link: "https://www.saucedemo.com" }, { label: "OpenCart Demo", link: "http://opencart.abstracta.us" }] },
        ]
      },
    ]
  },
  {
    id: 4, emoji: "🔥", title: "FASE 4", subtitle: "Performance Testing con JMeter",
    duration: "Semanas 15–17", color: "#EF4444", bg: "rgba(239,68,68,0.08)",
    salary: "Senior (~$6M–10M COP)",
    goal: "Al terminar esta fase podrás diseñar planes de prueba de performance, interpretar métricas y escribir reportes ejecutivos que entienden los gerentes.",
    tools: [
      { name: "Apache JMeter", icon: "⚡", desc: "Performance testing", link: "https://jmeter.apache.org/download_jmeter.cgi" },
      { name: "JMeter Plugins", icon: "🔌", desc: "Plugins adicionales", link: "https://jmeter-plugins.org" },
      { name: "BlazeMeter", icon: "🌩️", desc: "JMeter en la nube", link: "https://www.blazemeter.com" },
      { name: "ReqRes.in", icon: "🔗", desc: "API para practicar", link: "https://reqres.in" },
    ],
    weeks: [
      {
        week: "Semana 15", title: "JMeter: Fundamentos de Performance Testing",
        days: [
          { day: "LUN", topic: "¿Qué es performance testing? Tipos y métricas clave", time: "3h", diff: 2, tKey: "p4w15d1", resources: [{ label: "Performance Testing Guide (BlazeMeter)", link: "https://www.blazemeter.com/blog/performance-testing-tutorial" }, { label: "JMeter Download", link: "https://jmeter.apache.org/download_jmeter.cgi" }] },
          { day: "MAR", topic: "JMeter: interfaz, Thread Groups y HTTP Sampler", time: "3h", diff: 2, tKey: "p4w15d2", resources: [{ label: "JMeter Tutorial (Guru99)", link: "https://www.guru99.com/jmeter-tutorials.html" }] },
          { day: "MIÉ", topic: "Listeners: Summary Report y Aggregate Report", time: "3h", diff: 2, tKey: "p4w15d3", resources: [{ label: "JMeter Listeners Tutorial", link: "https://www.guru99.com/view-results-tree-get-response-data.html" }] },
          { day: "JUE", topic: "Ramp-Up, Think Time y patrones de carga realistas", time: "3h", diff: 3, tKey: "p4w15d4", resources: [{ label: "JMeter Plugins Manager", link: "https://jmeter-plugins.org/install/Install" }] },
          { day: "VIE", topic: "PRÁCTICA: Primer test de carga a JSONPlaceholder", time: "3h", diff: 2, tKey: "p4w15d5", resources: [{ label: "JSONPlaceholder API", link: "https://jsonplaceholder.typicode.com" }] },
        ]
      },
      {
        week: "Semana 16", title: "JMeter Avanzado",
        days: [
          { day: "LUN", topic: "Extractores: JSON Path y Regular Expression Extractor", time: "3h", diff: 3, tKey: "p4w16d1", resources: [{ label: "JMeter JSON Extractor", link: "https://www.blazemeter.com/blog/api-testing-with-jmeter-and-json-extractor" }] },
          { day: "MAR", topic: "Assertions: Response, JSON y Duration Assertion", time: "3h", diff: 2, tKey: "p4w16d2", resources: [{ label: "JMeter Assertions Tutorial", link: "https://www.guru99.com/assertions-in-jmeter.html" }] },
          { day: "MIÉ", topic: "CSV Data Set Config: tests con múltiples datos", time: "3h", diff: 2, tKey: "p4w16d3", resources: [{ label: "JMeter CSV Data Set", link: "https://www.guru99.com/jmeter-parameterization.html" }] },
          { day: "JUE", topic: "Non-GUI mode y generación de reporte HTML", time: "3h", diff: 2, tKey: "p4w16d4", resources: [{ label: "JMeter Non-GUI Mode", link: "https://jmeter.apache.org/usermanual/get-started.html#non_gui" }] },
          { day: "VIE", topic: "PRÁCTICA: Test completo con CSV + extractores + reporte HTML", time: "3h", diff: 3, tKey: "p4w16d5", resources: [{ label: "ReqRes.in", link: "https://reqres.in" }] },
        ]
      },
      {
        week: "Semana 17", title: "Análisis e Interpretación de Resultados",
        days: [
          { day: "LUN", topic: "Cómo leer un reporte de performance como QA Senior", time: "3h", diff: 3, tKey: "p4w17d1", resources: [{ label: "Performance Test Report Template", link: "https://www.blazemeter.com/blog/performance-testing-report-template" }] },
          { day: "MAR", topic: "Identificar cuellos de botella y reportar defectos de performance", time: "3h", diff: 3, tKey: "p4w17d2", resources: [{ label: "Performance Testing Anti-Patterns", link: "https://www.blazemeter.com/blog/jmeter-mistakes" }] },
          { day: "MIÉ", topic: "PRÁCTICA: Load + Stress test + reporte ejecutivo", time: "3h", diff: 3, tKey: "p4w17d3", resources: [{ label: "ReqRes.in", link: "https://reqres.in" }] },
          { day: "JUE–VIE", topic: "PROYECTO FASE 4: Plan completo de performance (3 escenarios)", time: "6h", diff: 4, tKey: "p4w17d4", resources: [{ label: "Petstore Swagger API", link: "https://petstore.swagger.io" }] },
        ]
      },
    ]
  },
  {
    id: 5, emoji: "🚀", title: "FASE 5", subtitle: "Portfolio, Empleabilidad y Proyecto Integrador",
    duration: "Semanas 18–20", color: "#A78BFA", bg: "rgba(167,139,250,0.08)",
    salary: "Semi-Senior / Senior (~$5M–12M COP)",
    goal: "Al terminar tendrás un portfolio en GitHub que demuestra tus skills, CV y LinkedIn optimizados para QA, y estarás listo para entrevistas técnicas.",
    tools: [
      { name: "GitHub", icon: "🐙", desc: "Portfolio público", link: "https://github.com" },
      { name: "LinkedIn", icon: "💼", desc: "Red profesional", link: "https://linkedin.com" },
      { name: "Canva", icon: "🎨", desc: "Diseñar CV atractivo", link: "https://canva.com" },
      { name: "GetOnBoard", icon: "🎯", desc: "Ofertas tech en LatAm", link: "https://getonbrd.com" },
    ],
    weeks: [
      {
        week: "Semana 18", title: "CI/CD, Buenas Prácticas y Organización",
        days: [
          { day: "LUN", topic: "Pipeline completo: Karate + Cypress en GitHub Actions", time: "3h", diff: 3, tKey: "p5w18d1", resources: [{ label: "GitHub Actions Marketplace", link: "https://github.com/marketplace?type=actions" }] },
          { day: "MAR", topic: "Estrategias: Smoke vs Regression vs Sanity", time: "3h", diff: 2, tKey: "p5w18d2", resources: [{ label: "Test Strategy Guide", link: "https://www.guru99.com/test-strategy.html" }] },
          { day: "MIÉ", topic: "README profesional con badges e instrucciones claras", time: "3h", diff: 1, tKey: "p5w18d3", resources: [{ label: "Shields.io (badges)", link: "https://shields.io" }, { label: "README.so (generador)", link: "https://readme.so" }] },
          { day: "JUE", topic: "Organiza tus 3 proyectos en GitHub con READMEs", time: "3h", diff: 1, tKey: "p5w18d4", resources: [{ label: "GitHub Profile README", link: "https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme" }] },
          { day: "VIE", topic: "Configuración por ambientes y manejo de secretos", time: "3h", diff: 2, tKey: "p5w18d5", resources: [{ label: "GitHub Secrets", link: "https://docs.github.com/en/actions/security-guides/using-secrets-in-github-actions" }] },
        ]
      },
      {
        week: "Semana 19", title: "LinkedIn, CV y Preparación para Entrevistas",
        days: [
          { day: "LUN", topic: "Optimiza tu LinkedIn para QA Automation Engineer", time: "3h", diff: 1, tKey: "p5w19d1", resources: [{ label: "LinkedIn", link: "https://www.linkedin.com" }] },
          { day: "MAR", topic: "CV QA: qué poner cuando no tienes experiencia laboral", time: "3h", diff: 1, tKey: "p5w19d2", resources: [{ label: "Canva CV templates", link: "https://www.canva.com/resumes/templates" }] },
          { day: "MIÉ", topic: "Preguntas de entrevista QA con respuestas recomendadas", time: "3h", diff: 2, tKey: "p5w19d3", resources: [{ label: "QA Interview Questions (Guru99)", link: "https://www.guru99.com/software-testing-interview-questions.html" }] },
          { day: "JUE", topic: "Mock technical interview: prueba en vivo sin ayuda", time: "3h", diff: 3, tKey: "p5w19d4", resources: [{ label: "Glassdoor QA Questions", link: "https://www.glassdoor.com/Interview/qa-automation-engineer-interview-questions-SRCH_KO0,22.htm" }] },
          { day: "VIE", topic: "Dónde aplicar y cómo hacerlo en Colombia", time: "3h", diff: 1, tKey: "p5w19d5", resources: [{ label: "GetOnBoard Colombia", link: "https://www.getonbrd.com/jobs/testing" }, { label: "Torre.ai", link: "https://torre.ai" }] },
        ]
      },
      {
        week: "Semana 20", title: "PROYECTO INTEGRADOR FINAL",
        days: [
          { day: "LUN–VIE", topic: "MEGA PROYECTO: Suite QA completa — Manual + Karate + Cypress + JMeter", time: "15h", diff: 5, tKey: "p5w20d1", resources: [{ label: "The Internet Heroku", link: "https://the-internet.herokuapp.com" }, { label: "OpenCart Demo", link: "http://opencart.abstracta.us" }] },
        ]
      },
    ]
  },
];

const INTERVIEW_QA = [
  { q: "¿Cuál es la diferencia entre QA, QC y Testing?", a: "QA es preventivo (mejora procesos), QC es reactivo (inspecciona el producto ya construido), Testing es la actividad técnica de ejecutar el software para encontrar bugs. QA es el proceso, QC es la inspección, Testing es la técnica." },
  { q: "¿Qué es la pirámide de testing?", a: "Modelo que define la proporción ideal: muchos tests unitarios (base, rápidos y baratos), algunos de integración (medio), pocos E2E (cima, lentos y costosos). Evita el anti-patrón 'Ice Cream Cone' que tiene muchos E2E y pocos unitarios." },
  { q: "¿Cuándo automatizar y cuándo NO?", a: "Automatizar: tests repetitivos, regresión frecuente, smoke tests, datos masivos. NO automatizar: tests exploratorios, UI que cambia frecuentemente, tests de usabilidad, tests one-shot (se ejecutan una sola vez)." },
  { q: "¿Qué es el Page Object Model (POM)?", a: "Patrón de diseño que separa la lógica de los tests de los selectores y acciones de las páginas. Mejora mantenibilidad: si cambia un selector, solo cambias en la Page class, no en todos los tests." },
  { q: "¿Cuál es la diferencia entre severidad y prioridad de un bug?", a: "Severidad = impacto técnico en el sistema (Critical/High/Medium/Low). Prioridad = urgencia para el negocio. Pueden ser inversas: un logo pixelado tiene severidad Low pero puede ser prioridad High si hay una presentación importante mañana." },
  { q: "¿Qué es un test flaky y cómo lo manejarías?", a: "Test que falla intermitentemente sin cambios en código. Causas comunes: timeouts insuficientes, dependencia del orden de ejecución, datos de prueba no controlados. Lo marcaría con @flaky, investigaría la causa raíz y lo arreglaría con waits explícitos o mejor setup/teardown." },
  { q: "Explica OAuth2 en el contexto de testing de APIs", a: "Flujo: cliente envía client_id + client_secret al servidor de auth, recibe un access_token con tiempo de expiración. En automatización haces login UNA SOLA VEZ (callSingle en Karate), guardas el token y lo reutilizas en todos los tests de la suite." },
  { q: "¿Qué es el percentil 95 en performance testing?", a: "Significa que el 95% de los usuarios experimentaron un tiempo de respuesta igual o menor a ese valor. Es más representativo que el promedio porque excluye outliers. Un P95 de 2s significa que 95 de cada 100 usuarios recibieron respuesta en máximo 2 segundos." },
  { q: "¿Cómo manejas datos sensibles (contraseñas, tokens) en automatización?", a: "Nunca se hardcodean en el código. Se usan variables de entorno del sistema operativo, secretos del CI/CD (GitHub Secrets), archivos .env en el .gitignore, o gestores de secretos como Vault. El código debe poder ejecutarse en cualquier ambiente sin credenciales embebidas." },
  { q: "¿Qué estrategia usarías para testear una API con 100 endpoints?", a: "Risk-based testing: identificar los endpoints de mayor impacto de negocio. Crear smoke suite (20% endpoints críticos) y regression suite (80%). Priorizar autenticación, CRUD de entidades principales y flujos críticos del negocio." },
];

const GLOSSARY = [
  { term: "API", def: "Application Programming Interface. Interfaz que permite comunicación entre sistemas." },
  { term: "Assertion", def: "Verificación que comprueba que el resultado es el esperado. Si falla, el test falla." },
  { term: "BDD", def: "Behavior Driven Development. Escribir tests en lenguaje natural: Given/When/Then." },
  { term: "Bug", def: "Defecto o error en el software que causa comportamiento inesperado o incorrecto." },
  { term: "CI/CD", def: "Continuous Integration/Deployment. Pipeline automático que corre tests en cada cambio de código." },
  { term: "Coverage", def: "Porcentaje del código o funcionalidades cubiertas por tests automatizados." },
  { term: "E2E", def: "End-to-End testing. Prueba el flujo completo del usuario desde inicio hasta el final." },
  { term: "Fixture", def: "Datos de prueba externos (JSON, CSV) usados en tests automatizados para separar datos del código." },
  { term: "Flaky Test", def: "Test que falla intermitentemente sin cambios en el código. Indica inestabilidad." },
  { term: "Gherkin", def: "Lenguaje BDD con keywords: Feature, Scenario, Given, When, Then, And, But." },
  { term: "HTTP", def: "HyperText Transfer Protocol. Protocolo de comunicación de la web." },
  { term: "JWT", def: "JSON Web Token. Token estándar para autenticación con datos codificados en Base64." },
  { term: "Load Testing", def: "Prueba con carga normal esperada para verificar rendimiento en condiciones habituales." },
  { term: "Mock", def: "Objeto simulado que imita el comportamiento de uno real para aislar tests." },
  { term: "OAuth2", def: "Protocolo de autorización. client_id + secret → access_token con tiempo de expiración." },
  { term: "POM", def: "Page Object Model. Patrón que separa selectores y acciones de los tests en clases." },
  { term: "Regression Testing", def: "Verificar que funcionalidades existentes siguen funcionando después de nuevos cambios." },
  { term: "REST", def: "Representational State Transfer. Estilo arquitectural para APIs que usa HTTP." },
  { term: "Sanity Testing", def: "Prueba rápida de un área específica después de un fix. Subconjunto de regresión." },
  { term: "SDLC", def: "Software Development Life Cycle. Proceso completo para construir software." },
  { term: "Smoke Testing", def: "Prueba rápida de las funcionalidades más críticas. ¿Arranca el sistema y funciona lo básico?" },
  { term: "Stress Testing", def: "Llevar el sistema más allá de su capacidad para encontrar el punto de quiebre." },
  { term: "TPS", def: "Transactions Per Second. Métrica de performance: operaciones procesadas por segundo." },
  { term: "UAT", def: "User Acceptance Testing. El cliente valida que el software cumple sus necesidades." },
  { term: "Unit Test", def: "Prueba de una función o método aislado. Normalmente escritas por los desarrolladores." },
];

// ─── COMPONENT ─────────────────────────────────────────────────────────────────

export default function QARoadmapPro() {
  const [tab, setTab] = useState("roadmap");
  const [activePhase, setActivePhase] = useState(0);
  const [expandedWeek, setExpandedWeek] = useState(null);
  const [expandedDay, setExpandedDay] = useState(null);
  const [completedDays, setCompletedDays] = useState({});
  const [glossarySearch, setGlossarySearch] = useState("");

  const phase = PHASES[activePhase];

  const toggleDay = (weekIdx, dayIdx) => {
    const key = `${weekIdx}-${dayIdx}`;
    setExpandedDay(expandedDay === key ? null : key);
  };

  const toggleComplete = (phaseId, weekIdx, dayIdx, e) => {
    e.stopPropagation();
    const key = `p${phaseId}-w${weekIdx}-d${dayIdx}`;
    setCompletedDays(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const phaseProgress = (p) => {
    let total = 0, done = 0;
    p.weeks.forEach((w, wi) => {
      w.days.forEach((_, di) => {
        total++;
        if (completedDays[`p${p.id}-w${wi}-d${di}`]) done++;
      });
    });
    return total > 0 ? Math.round((done / total) * 100) : 0;
  };

  const totalProgress = () => {
    let total = 0, done = 0;
    PHASES.forEach(p => {
      p.weeks.forEach((w, wi) => {
        w.days.forEach((_, di) => {
          total++;
          if (completedDays[`p${p.id}-w${wi}-d${di}`]) done++;
        });
      });
    });
    return total > 0 ? Math.round((done / total) * 100) : 0;
  };

  const diffLabel = (d) => {
    const map = { 1: "Básico", 2: "Fácil", 3: "Medio", 4: "Avanzado", 5: "Experto" };
    const colors = { 1: "#10b981", 2: "#34d399", 3: "#f59e0b", 4: "#ef4444", 5: "#a855f7" };
    return (
      <span style={{
        fontSize: "10px", padding: "2px 6px", borderRadius: "3px",
        background: colors[d] + "22", color: colors[d],
        border: `1px solid ${colors[d]}44`, fontWeight: 700
      }}>{map[d]}</span>
    );
  };

  const filteredGlossary = GLOSSARY.filter(g =>
    g.term.toLowerCase().includes(glossarySearch.toLowerCase()) ||
    g.def.toLowerCase().includes(glossarySearch.toLowerCase())
  );

  const tabs = [
    { id: "roadmap", label: "📍 Roadmap" },
    { id: "interview", label: "🎯 Entrevistas" },
    { id: "glossary", label: "📖 Glosario" },
  ];

  return (
    <div style={{ fontFamily: "'JetBrains Mono', 'Courier New', monospace", background: "#080b12", minHeight: "100vh", color: "#e2e8f0" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #0d1117, #111827)", borderBottom: "1px solid #1e2d3d", padding: "20px 20px 0" }}>
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <div style={{ fontSize: "10px", letterSpacing: "4px", color: "#00FF87", marginBottom: "6px" }}>// QA ENGINEER ROADMAP</div>
              <h1 style={{ fontSize: "clamp(22px, 4vw, 36px)", fontWeight: 900, margin: 0, color: "#fff", letterSpacing: "-0.5px" }}>
                De 0 a QA Automation<br />
                <span style={{ color: "#00FF87" }}>en 20 semanas</span>
              </h1>
            </div>
            <div style={{ background: "#111827", border: "1px solid #1e2d3d", borderRadius: "12px", padding: "12px 16px", textAlign: "center" }}>
              <div style={{ fontSize: "28px", fontWeight: 900, color: "#00FF87" }}>{totalProgress()}%</div>
              <div style={{ fontSize: "10px", color: "#6b7280", letterSpacing: "1px" }}>COMPLETADO</div>
              <div style={{ background: "#1e2d3d", borderRadius: "4px", height: "4px", width: "80px", margin: "8px auto 0" }}>
                <div style={{ background: "#00FF87", height: "100%", borderRadius: "4px", width: `${totalProgress()}%`, transition: "width 0.4s" }} />
              </div>
            </div>
          </div>
          <div style={{ display: "flex", gap: "0" }}>
            {tabs.map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                background: "none", border: "none",
                borderBottom: tab === t.id ? "2px solid #00FF87" : "2px solid transparent",
                color: tab === t.id ? "#00FF87" : "#6b7280",
                padding: "10px 16px", cursor: "pointer", fontSize: "12px",
                fontFamily: "'JetBrains Mono', monospace", fontWeight: tab === t.id ? 700 : 400,
                transition: "all 0.2s",
              }}>{t.label}</button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "20px 16px" }}>

        {tab === "roadmap" && (
          <>
            {/* Phase pills */}
            <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
              {PHASES.map((p, i) => {
                const prog = phaseProgress(p);
                return (
                  <button key={i} onClick={() => { setActivePhase(i); setExpandedWeek(null); setExpandedDay(null); }} style={{
                    background: activePhase === i ? p.bg : "#111827",
                    border: `1px solid ${activePhase === i ? p.color + "66" : "#1e2d3d"}`,
                    borderRadius: "8px", padding: "8px 14px", cursor: "pointer",
                    color: activePhase === i ? p.color : "#4b5563",
                    fontSize: "12px", fontFamily: "inherit", fontWeight: activePhase === i ? 700 : 400,
                    transition: "all 0.2s", display: "flex", alignItems: "center", gap: "6px",
                  }}>
                    <span>{p.emoji}</span>
                    <span>{p.title.replace("FASE ", "F")}</span>
                    {prog > 0 && <span style={{ background: p.color + "33", color: p.color, borderRadius: "20px", padding: "1px 6px", fontSize: "10px" }}>{prog}%</span>}
                  </button>
                );
              })}
            </div>

            {/* Phase header */}
            <div style={{ background: "#0d1117", border: `1px solid ${phase.color}33`, borderLeft: `3px solid ${phase.color}`, borderRadius: "8px", padding: "20px", marginBottom: "20px" }}>
              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "flex-start" }}>
                <span style={{ fontSize: "36px" }}>{phase.emoji}</span>
                <div style={{ flex: 1, minWidth: "200px" }}>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "6px", alignItems: "center" }}>
                    <span style={{ background: phase.bg, color: phase.color, border: `1px solid ${phase.color}44`, padding: "2px 8px", borderRadius: "4px", fontSize: "10px", letterSpacing: "2px", fontWeight: 700 }}>{phase.title}</span>
                    <span style={{ color: "#6b7280", fontSize: "11px" }}>{phase.duration}</span>
                    <span style={{ color: "#10b981", fontSize: "11px", background: "rgba(16,185,129,0.1)", padding: "2px 8px", borderRadius: "4px", border: "1px solid rgba(16,185,129,0.2)" }}>💰 {phase.salary}</span>
                  </div>
                  <h2 style={{ fontSize: "20px", fontWeight: 800, margin: "0 0 6px", color: "#fff" }}>{phase.subtitle}</h2>
                  <p style={{ color: "#9ca3af", margin: "0 0 12px", fontSize: "13px", lineHeight: 1.5 }}>{phase.goal}</p>
                  <div>
                    <div style={{ fontSize: "10px", color: "#6b7280", letterSpacing: "2px", marginBottom: "6px" }}>HERRAMIENTAS</div>
                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                      {phase.tools.map((t, ti) => (
                        <a key={ti} href={t.link} target="_blank" rel="noopener noreferrer" style={{
                          background: "#111827", border: "1px solid #1e2d3d", borderRadius: "6px",
                          padding: "4px 10px", fontSize: "11px", color: "#9ca3af", textDecoration: "none",
                          display: "flex", alignItems: "center", gap: "4px",
                        }}>{t.icon} {t.name}</a>
                      ))}
                    </div>
                  </div>
                </div>
                <div style={{ textAlign: "center", minWidth: "70px" }}>
                  <div style={{ fontSize: "26px", fontWeight: 900, color: phase.color }}>{phaseProgress(phase)}%</div>
                  <div style={{ fontSize: "10px", color: "#6b7280" }}>PROGRESO</div>
                  <div style={{ background: "#1e2d3d", borderRadius: "4px", height: "4px", marginTop: "6px" }}>
                    <div style={{ background: phase.color, height: "100%", borderRadius: "4px", width: `${phaseProgress(phase)}%`, transition: "width 0.4s" }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Weeks */}
            {phase.weeks.map((w, wi) => {
              const weekDone = w.days.filter((_, di) => completedDays[`p${phase.id}-w${wi}-d${di}`]).length;
              return (
                <div key={wi} style={{ marginBottom: "10px" }}>
                  <button onClick={() => { setExpandedWeek(expandedWeek === wi ? null : wi); setExpandedDay(null); }} style={{
                    width: "100%", background: expandedWeek === wi ? "#0d1117" : "#111827",
                    border: `1px solid ${expandedWeek === wi ? phase.color + "44" : "#1e2d3d"}`,
                    borderRadius: expandedWeek === wi ? "8px 8px 0 0" : "8px",
                    padding: "14px 16px", cursor: "pointer",
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    color: "#fff", fontFamily: "inherit", transition: "all 0.2s",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{
                        width: "36px", height: "36px", background: phase.bg,
                        border: `1px solid ${phase.color}44`, borderRadius: "6px",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: "13px", fontWeight: 700, color: phase.color,
                      }}>{wi + 1}</div>
                      <div style={{ textAlign: "left" }}>
                        <div style={{ fontSize: "10px", color: "#6b7280", letterSpacing: "1px" }}>{w.week}</div>
                        <div style={{ fontSize: "14px", fontWeight: 700 }}>{w.title}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      {weekDone > 0 && (
                        <span style={{ fontSize: "11px", color: "#10b981", background: "rgba(16,185,129,0.1)", padding: "2px 8px", borderRadius: "4px" }}>
                          {weekDone}/{w.days.length} ✓
                        </span>
                      )}
                      <span style={{ color: phase.color, fontSize: "16px", transition: "transform 0.2s", transform: expandedWeek === wi ? "rotate(90deg)" : "none" }}>›</span>
                    </div>
                  </button>

                  {expandedWeek === wi && (
                    <div style={{ border: `1px solid ${phase.color}33`, borderTop: "none", borderRadius: "0 0 8px 8px", overflow: "hidden", background: "#080b12" }}>
                      {w.days.map((d, di) => {
                        const dayKey = `${wi}-${di}`;
                        const isOpen = expandedDay === dayKey;
                        const isDone = completedDays[`p${phase.id}-w${wi}-d${di}`];
                        const theoryText = T[d.tKey] || "";
                        return (
                          <div key={di} style={{ borderBottom: di < w.days.length - 1 ? "1px solid #1e2d3d" : "none" }}>
                            <div onClick={() => toggleDay(wi, di)} style={{
                              padding: "12px 16px", cursor: "pointer",
                              display: "grid", gridTemplateColumns: "40px 1fr auto",
                              gap: "12px", alignItems: "center",
                              background: isDone ? "rgba(16,185,129,0.04)" : (isOpen ? "#0d1117" : "transparent"),
                            }}>
                              <div style={{
                                background: isDone ? "rgba(16,185,129,0.15)" : phase.bg,
                                color: isDone ? "#10b981" : phase.color,
                                borderRadius: "4px", padding: "4px 0", fontSize: "10px",
                                fontWeight: 700, textAlign: "center",
                                border: `1px solid ${isDone ? "#10b98133" : phase.color + "33"}`,
                              }}>{d.day}</div>
                              <div>
                                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                                  <span style={{ fontSize: "13px", color: isDone ? "#6b7280" : "#e2e8f0", textDecoration: isDone ? "line-through" : "none" }}>{d.topic}</span>
                                  {diffLabel(d.diff)}
                                </div>
                                <div style={{ display: "flex", gap: "10px", marginTop: "3px" }}>
                                  <span style={{ fontSize: "10px", color: "#4b5563" }}>⏱ {d.time}</span>
                                  <span style={{ fontSize: "10px", color: "#4b5563" }}>📚 {d.resources.length} recursos</span>
                                </div>
                              </div>
                              <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                                <button onClick={(e) => toggleComplete(phase.id, wi, di, e)} style={{
                                  width: "22px", height: "22px", borderRadius: "4px",
                                  border: `2px solid ${isDone ? "#10b981" : "#374151"}`,
                                  background: isDone ? "#10b981" : "transparent",
                                  cursor: "pointer", display: "flex", alignItems: "center",
                                  justifyContent: "center", fontSize: "12px", color: "#fff",
                                  transition: "all 0.15s", flexShrink: 0,
                                }}>{isDone ? "✓" : ""}</button>
                                <span style={{ color: "#374151", fontSize: "12px" }}>{isOpen ? "▲" : "▼"}</span>
                              </div>
                            </div>

                            {isOpen && (
                              <div style={{ padding: "0 16px 16px", background: "#0a0e18" }}>
                                {/* Theory */}
                                <div style={{ background: "#0d1117", border: `1px solid ${phase.color}22`, borderRadius: "8px", padding: "16px", marginBottom: "12px" }}>
                                  <div style={{ fontSize: "10px", color: phase.color, letterSpacing: "2px", marginBottom: "10px", fontWeight: 700 }}>// TEORÍA DEL DÍA</div>
                                  <pre style={{
                                    margin: 0, fontSize: "12px", color: "#c4cdd6",
                                    lineHeight: 1.7, whiteSpace: "pre-wrap", fontFamily: "inherit",
                                    wordBreak: "break-word",
                                  }}>{theoryText}</pre>
                                </div>
                                {/* Resources */}
                                <div>
                                  <div style={{ fontSize: "10px", color: "#6b7280", letterSpacing: "2px", marginBottom: "8px" }}>RECURSOS GRATUITOS</div>
                                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                                    {d.resources.map((r, ri) => (
                                      <a key={ri} href={r.link} target="_blank" rel="noopener noreferrer" style={{
                                        background: "#111827", border: "1px solid #1e2d3d",
                                        borderRadius: "6px", padding: "6px 12px",
                                        fontSize: "12px", color: "#60a5fa", textDecoration: "none",
                                      }}>🔗 {r.label}</a>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </>
        )}

        {tab === "interview" && (
          <div>
            <div style={{ background: "#0d1117", border: "1px solid #1e2d3d", borderRadius: "8px", padding: "16px", marginBottom: "20px" }}>
              <h2 style={{ margin: "0 0 4px", color: "#fff", fontSize: "18px" }}>🎯 Preguntas de Entrevista QA</h2>
              <p style={{ margin: 0, color: "#6b7280", fontSize: "13px" }}>Haz clic en cada pregunta para ver la respuesta recomendada.</p>
            </div>
            {INTERVIEW_QA.map((item, i) => (
              <InterviewCard key={i} item={item} index={i} />
            ))}
            <div style={{ background: "#0d1117", border: "1px solid #1e2d3d", borderRadius: "8px", padding: "20px", marginTop: "20px" }}>
              <h3 style={{ color: "#00FF87", margin: "0 0 12px", fontSize: "13px", letterSpacing: "2px" }}>// CONSEJOS PARA LA ENTREVISTA</h3>
              {[
                ["📋", "Siempre muestra tu GitHub cuando te pregunten por experiencia"],
                ["🗣️", "Usa la metodología STAR: Situación, Tarea, Acción, Resultado"],
                ["🔁", "Si no sabes algo, di 'no lo he usado pero sé cómo aprenderlo'"],
                ["💡", "Haz preguntas al final: ¿Qué stack usan? ¿Cómo es el proceso de QA?"],
                ["⏱️", "En coding test: lee todo primero, piensa, luego escribe"],
                ["🎯", "Demuestra que entiendes el negocio, no solo las herramientas"],
              ].map(([icon, tip], i) => (
                <div key={i} style={{ display: "flex", gap: "10px", padding: "8px 0", borderBottom: i < 5 ? "1px solid #1e2d3d" : "none" }}>
                  <span style={{ fontSize: "16px" }}>{icon}</span>
                  <span style={{ fontSize: "13px", color: "#9ca3af" }}>{tip}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "glossary" && (
          <div>
            <div style={{ background: "#0d1117", border: "1px solid #1e2d3d", borderRadius: "8px", padding: "16px", marginBottom: "20px" }}>
              <h2 style={{ margin: "0 0 12px", color: "#fff", fontSize: "18px" }}>📖 Glosario QA</h2>
              <input
                value={glossarySearch}
                onChange={e => setGlossarySearch(e.target.value)}
                placeholder="Buscar término..."
                style={{
                  width: "100%", background: "#111827", border: "1px solid #374151",
                  borderRadius: "6px", padding: "10px 14px", color: "#e2e8f0",
                  fontSize: "14px", fontFamily: "inherit", outline: "none", boxSizing: "border-box",
                }}
              />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "10px" }}>
              {filteredGlossary.map((g, i) => (
                <div key={i} style={{ background: "#0d1117", border: "1px solid #1e2d3d", borderRadius: "8px", padding: "14px" }}>
                  <div style={{ fontSize: "14px", fontWeight: 700, color: "#00FF87", marginBottom: "6px" }}>{g.term}</div>
                  <div style={{ fontSize: "13px", color: "#9ca3af", lineHeight: 1.5 }}>{g.def}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function InterviewCard({ item, index }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ marginBottom: "8px", background: "#0d1117", border: `1px solid ${open ? "#374151" : "#1e2d3d"}`, borderRadius: "8px", overflow: "hidden" }}>
      <button onClick={() => setOpen(!open)} style={{
        width: "100%", padding: "14px 16px", background: "none", border: "none",
        cursor: "pointer", display: "flex", gap: "12px", alignItems: "flex-start",
        textAlign: "left", color: "#e2e8f0", fontFamily: "'JetBrains Mono', monospace",
      }}>
        <span style={{ color: "#374151", fontSize: "12px", fontWeight: 700, minWidth: "28px" }}>Q{index + 1}</span>
        <span style={{ fontSize: "13px", flex: 1 }}>{item.q}</span>
        <span style={{ color: "#374151", fontSize: "14px" }}>{open ? "▲" : "▼"}</span>
      </button>
      {open && (
        <div style={{ padding: "0 16px 14px 56px" }}>
          <div style={{ background: "rgba(0,255,135,0.05)", border: "1px solid rgba(0,255,135,0.15)", borderRadius: "6px", padding: "12px" }}>
            <div style={{ fontSize: "10px", color: "#00FF87", letterSpacing: "2px", marginBottom: "6px" }}>// RESPUESTA</div>
            <p style={{ margin: 0, fontSize: "13px", color: "#9ca3af", lineHeight: 1.6 }}>{item.a}</p>
          </div>
        </div>
      )}
    </div>
  );
}