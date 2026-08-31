# DOCUMENTACIÓN DEL TALLER TDD — BACKEND

# Taller TDD — Backend con Mocha y Chai

## Descripción

Este proyecto corresponde al taller de **Test-Driven Development (TDD) aplicado al Backend**, desarrollado con **JavaScript, Node.js, Mocha y Chai**.

El objetivo es implementar y validar una lógica de negocio para la validación de pedidos mediante pruebas automatizadas.

La solución contempla diferentes escenarios de validación, incluyendo pedidos válidos e inválidos.

---

## Tecnologías utilizadas

* **JavaScript**
* **Node.js**
* **Mocha** — Framework para ejecución de pruebas.
* **Chai** — Biblioteca para realizar aserciones.
* **npm** — Gestión de dependencias y ejecución de scripts.

---

## Estructura del proyecto

```text
taller-tdd-mocha/
│
├── src/
│   └── validarPedido.js
│
├── test/
│   └── validarPedido.test.js
│
├── .gitignore
├── package.json
└── package-lock.json
```

---

## Lógica de validación

La función `validarPedido()` permite comprobar diferentes condiciones relacionadas con un pedido:

* El pedido debe contener al menos un producto.
* El total debe ser mayor que cero.
* El método de pago debe ser válido.
* Los pedidos mediante contraentrega no pueden superar los $500.000.
* Cuando todas las condiciones se cumplen, el pedido es considerado válido.

---

## Instalación

Clonar el repositorio y acceder al directorio del proyecto:

```bash
git clone <URL_DEL_REPOSITORIO>
cd taller-tdd-mocha
```

Instalar las dependencias:

```bash
npm install
```

---

## Ejecución de las pruebas

Para ejecutar las pruebas automatizadas:

```bash
npm test
```

El comando ejecuta:

```bash
mocha test --exit
```

---

## Pruebas implementadas

Se desarrollaron cinco escenarios principales:

| # | Escenario                         | Resultado |
| - | --------------------------------- | --------- |
| 1 | Pedido sin productos              | ✅         |
| 2 | Total igual a 0                   | ✅         |
| 3 | Método de pago inválido           | ✅         |
| 4 | Contraentrega superior a $500.000 | ✅         |
| 5 | Pedido válido                     | ✅         |

---

## Resultado de las pruebas

La ejecución actual del proyecto produce:

```text
5 passing (6ms)
```

Esto indica que los **5 casos de prueba fueron ejecutados correctamente y no se presentaron fallos**.

```text
5 pruebas
    ↓
5 exitosas
    ↓
0 fallos
```

---

## Flujo de ejecución

```text
Código de validación
        │
        ▼
validarPedido()
        │
        ▼
Pruebas automatizadas
        │
        ▼
Mocha
        │
        ▼
Chai
        │
        ▼
Resultado de las pruebas
```

---

## Objetivo del taller

El ejercicio permite aplicar los conceptos fundamentales de **TDD y pruebas automatizadas en Backend**, verificando el comportamiento de la lógica de negocio mediante diferentes escenarios antes de integrar esta lógica con una interfaz de usuario.

---

## Autor

**Taller académico — Ingeniería de Sistemas**



## 1. Introducción

En la primera parte del taller se desarrolló un módulo de **validación de pedidos** orientado al backend de una tienda en línea. El objetivo principal fue aplicar la metodología **TDD (Test-Driven Development)** para implementar y comprobar las reglas de negocio relacionadas con la validación de un pedido antes de confirmar una compra.

El módulo desarrollado permite determinar si un pedido cumple con las condiciones establecidas y, en caso contrario, identificar los errores correspondientes.

La lógica principal se concentró en la función:

```javascript
validarPedido()
```

Esta función recibe la información de un pedido y verifica diferentes reglas de negocio definidas para el sistema.

---

## 2. Contexto del problema

El contexto planteado para el desarrollo fue el siguiente:

> Se trabaja en el equipo de backend de una tienda en línea y se solicita implementar y probar un módulo de validación de pedidos (`validarPedido.js`) que revise las reglas de negocio antes de confirmar una compra.

El propósito de esta validación es evitar que un pedido sea procesado cuando no cumple con las condiciones establecidas por el sistema.

### Reglas de negocio

Las reglas implementadas fueron:

1. El pedido debe contener al menos un producto.
2. El total del pedido debe ser mayor que cero.
3. El método de pago debe pertenecer a los métodos permitidos.
4. Los pedidos mediante **contraentrega** no pueden superar los **$500.000**.

---

## 3. Desarrollo mediante TDD

Para el desarrollo del módulo se aplicó el ciclo fundamental de **TDD**:

```text
RED → GREEN → REFACTOR
```

### 3.1. RED

En esta etapa se define una prueba que representa el comportamiento esperado del sistema.

Inicialmente, la prueba falla porque la funcionalidad todavía no está implementada o no cumple con el comportamiento esperado.

El objetivo es establecer primero el comportamiento que debe cumplir el código.

### 3.2. GREEN

Después de definir la prueba, se implementa la cantidad mínima de código necesaria para que esta pase correctamente.

En esta etapa se busca que la funcionalidad cumpla con los requisitos establecidos por las pruebas.

### 3.3. REFACTOR

Finalmente, se revisa y mejora la implementación.

El código puede ser reorganizado, simplificado o documentado sin modificar el comportamiento esperado que ya fue comprobado mediante las pruebas.

Este ciclo permite desarrollar la lógica de negocio de manera incremental y respaldar cada comportamiento mediante pruebas automatizadas.

---

## 4. Implementación de la validación

La función `validarPedido()` recibe un objeto que representa el pedido y realiza las validaciones correspondientes.

De forma conceptual, el proceso es:

```text
Pedido
  │
  ├── ¿Tiene productos?
  │
  ├── ¿El total es mayor que 0?
  │
  ├── ¿El método de pago es válido?
  │
  └── ¿Contraentrega supera $500.000?
          │
          ▼
    Resultado de validación
       ├── válido
       └── errores
```

La función devuelve un resultado que permite identificar si el pedido es válido y, cuando no lo es, cuáles reglas fueron incumplidas.

Ejemplo conceptual:

```javascript
{
    valido: true,
    errores: []
}
```

Cuando existen errores, el resultado contiene las condiciones que no fueron cumplidas.

---

## 5. Pruebas del backend

Para comprobar el funcionamiento de la lógica se utilizaron herramientas del ecosistema de JavaScript orientadas a pruebas automatizadas.

### Herramientas utilizadas

* **Node.js:** entorno utilizado para ejecutar el código JavaScript.
* **npm:** administrador de paquetes utilizado para instalar dependencias y ejecutar los scripts del proyecto.
* **Mocha:** framework utilizado para organizar y ejecutar las pruebas.
* **Chai:** biblioteca utilizada para realizar las aserciones sobre los resultados obtenidos.

La relación entre las herramientas puede representarse de la siguiente manera:

```text
Node.js
   │
   └── npm
        │
        ├── Mocha
        │     └── Ejecución y organización de pruebas
        │
        └── Chai
              └── Aserciones y comprobación de resultados
```

---

## 6. Escenarios de prueba

Las pruebas se diseñaron para comprobar tanto el **camino feliz** como diferentes escenarios negativos.

### 6.1. Pedido válido

Se comprueba que un pedido que contiene productos, tiene un total válido y utiliza un método de pago permitido sea aceptado por el sistema.

### 6.2. Pedido sin productos

Se verifica que el sistema rechace un pedido que no contiene ningún producto.

### 6.3. Total igual a cero

Se comprueba que un pedido cuyo total es `0` sea considerado inválido.

### 6.4. Total negativo

Se verifica que los valores negativos tampoco sean aceptados como total válido del pedido.

### 6.5. Método de pago inválido

Se comprueba que el sistema rechace métodos de pago que no se encuentren dentro de los métodos permitidos.

### 6.6. Contraentrega superior a $500.000

Se verifica la regla específica que limita el valor máximo permitido para pedidos mediante contraentrega.

---

## 7. Organización de las pruebas

Las pruebas siguen una estructura basada en:

```text
Arrange → Act → Assert
```

### Arrange

Se prepara la información necesaria para realizar la prueba.

### Act

Se ejecuta la función que se desea comprobar.

### Assert

Se verifica que el resultado obtenido corresponda con el resultado esperado.

Este patrón facilita la lectura de las pruebas y permite identificar claramente qué se prepara, qué se ejecuta y qué se espera obtener.

---

## 8. Ejecución de las pruebas

El proyecto utiliza un script de npm para ejecutar automáticamente las pruebas.

El comando utilizado es:

```bash
npm test
```

Este comando ejecuta el conjunto de pruebas configurado para el proyecto.

La ejecución permite comprobar que los diferentes escenarios definidos para `validarPedido()` produzcan los resultados esperados.

---

## 9. Resultado del backend

Después de implementar la lógica de validación y las pruebas correspondientes, se ejecutó el conjunto de pruebas automatizadas.

Los resultados permitieron comprobar el comportamiento de las principales reglas de negocio:

```text
Pedido válido
Pedido sin productos
Total igual a 0
Total negativo
Método de pago inválido
Contraentrega superior a $500.000
```

De esta manera, la implementación quedó respaldada por pruebas automatizadas que comprueban tanto condiciones válidas como condiciones que deben generar errores.

---

## 10. Relación con la siguiente etapa

Una vez comprobada la lógica de negocio en el backend, el siguiente paso del taller consiste en construir una interfaz **frontend** que permita al usuario introducir los datos del pedido e interactuar con el proceso de validación.

La segunda etapa incorpora pruebas de componentes y manipulación del **DOM (Document Object Model)** mediante herramientas como **Jest** y **React Testing Library**.

De esta manera, el taller permite avanzar desde:

```text
Pruebas de lógica de negocio
        ↓
Backend
        ↓
Frontend
        ↓
Interacción con el DOM
        ↓
Pruebas de componentes
        ↓
Integración
```

---

## 11. Conclusión

El desarrollo del módulo permitió aplicar los principios fundamentales de **TDD** en una funcionalidad de negocio concreta.

Mediante el ciclo **RED → GREEN → REFACTOR**, se establecieron primero los comportamientos esperados y posteriormente se implementó y mejoró la lógica necesaria para cumplirlos.

El uso de **Mocha**, **Chai**, **Node.js** y **npm** permitió automatizar la ejecución y comprobación de los escenarios definidos.

Como resultado, se obtuvo un módulo de validación de pedidos con reglas de negocio claramente definidas y respaldadas por pruebas automatizadas, estableciendo una base para la posterior incorporación del frontend y las pruebas de interacción con el DOM.
