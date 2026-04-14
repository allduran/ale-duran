Si eres de los que tiene el **Plugin Registration Tool** abierto más tiempo que el Visual Studio, tenemos que hablar seriamente.

Como desarrollador backend (PL-400 style), sabes que en cualquier otra tecnología (ASP.NET, Java, Python) subir código a producción sin tests unitarios es motivo de "tirón de orejas" o algo peor. Sin embargo, en el ecosistema de Dynamics 365 y Dataverse, hemos normalizado el **"subir y rezar"**. 

Es hora de romper ese ciclo y empezar a trabajar como ingenieros de software de verdad.

## 1. EL PROBLEMA: EL BUCLE INFINITO DEL "UPLOAD & PRAY"

Imagina que estás programando un plugin complejo: validaciones de crédito, cálculo de impuestos y creación de registros relacionados. El flujo típico de un desarrollador de Power Platform suele ser este:

1. Escribes el código en C#.
2. Compilas el `.dll`.
3. Abres el **Plugin Registration Tool** y actualizas el ensamblado.
4. Cruzas los dedos para que la herramienta no se cuelgue.
5. Vas a la App, creas un registro manual y... **Error**.
6. Abres el *Plugin Trace Log* y lees: *"Referencia a objeto no establecida como instancia de un objeto"*.

¿Dónde? ¿En qué línea? No lo sabes. Has perdido 10 o 15 minutos en un ciclo de despliegue para un error que podrías haber detectado en **100 milisegundos**. Si haces esto 20 veces al día, estás tirando tu jornada a la basura.

## 2. LA SOLUCIÓN CUTRE: TRACING Y DEBUGGING REMOTO

Para mitigar este dolor, solemos recurrir a dos parches que, aunque útiles, no son la solución definitiva:

* **TracingService por doquier:** Llenar el código de `tracingService.Trace("Pasa por aquí 1")`. Es el equivalente a debugear con `print()` en los años 90. Es sucio, lento de leer y te obliga a limpiar el código antes de pasarlo a producción.
* **El Profiler:** Instalar el Profiler en el entorno, capturar el error, descargarlo y adjuntar el proceso en Visual Studio. Funciona, pero es tedioso, requiere una conexión estable y, si el entorno de desarrollo va lento, tu productividad cae en picado.

## 3. LA SOLUCIÓN PRO: TESTING UNITARIO CON FAKEXRMEASY

La solución real no es testear contra Dataverse, sino **simular Dataverse en la memoria de tu ordenador**.

### ¿Qué es FakeXrmEasy?
Es un framework de *mocking* que crea un contexto de Dataverse en memoria. No necesita conexión a internet, no consume API calls y es increíblemente rápido. Te permite ejecutar tus plugins como si estuvieran en la nube, pero bajo tu control total.

### Configurando el "Laboratorio"
Para no ensuciar tu proyecto de plugins, la mejor práctica es:
1.  **Crear un proyecto de Test:** Una "Class Library" (.NET Framework 4.6.2) separada.
2.  **Instalar NuGets:** `FakeXrmEasy.v9` y tu framework de tests (MSTest o xUnit).
3.  **Referenciar tu proyecto de Plugins:** Para que el test pueda invocar tus clases.

## 4. EJEMPLOS REALES DE TRINCHERA

### Ejemplo A: Validación de Negocio (Pre-Operation)
*Escenario: Impedir que se cierre una Oportunidad como "Ganada" si no tiene una oferta relacionada.*

```csharp
[TestMethod]
public void No_Deberia_Ganar_Oportunidad_Sin_Oferta_Relacionada()
{
    var context = new XrmFakedContext();
    var opportunityId = Guid.NewGuid();

    // ARRANGE: Oportunidad en memoria sin registros relacionados
    var opp = new Entity("opportunity") { 
        Id = opportunityId, 
        ["statuscode"] = new OptionSetValue(1) 
    };
    context.Initialize(new List<Entity> { opp });

    var pluginContext = context.GetDefaultPluginContext();
    pluginContext.Stage = 20; // Pre-operation
    pluginContext.InputParameters["Target"] = new Entity("opportunity") { 
        Id = opportunityId, 
        ["statuscode"] = new OptionSetValue(3) // Intento de ganar
    };

    // ACT & ASSERT: El plugin debe lanzar la excepción antes de llegar a Dataverse
    var ex = Assert.ThrowsException<InvalidPluginExecutionException>(() => 
        context.ExecutePluginWith<ValidarOfertaPlugin>(pluginContext)
    );

    Assert.AreEqual("No puedes ganar la oportunidad sin una oferta adjunta.", ex.Message);
}
```

### Ejemplo B: Lógica de Agregación (Post-Operation)
*Escenario: Al crear un "Gasto", sumar automáticamente el importe al "Total" del Proyecto padre.*

```csharp
[TestMethod]
public void Deberia_Actualizar_Total_Proyecto_Al_Crear_Gasto()
{
    var context = new XrmFakedContext();
    var proyectoId = Guid.NewGuid();

    // ARRANGE: Proyecto con 100€ iniciales
    var proyecto = new Entity("new_proyecto") { 
        Id = proyectoId, 
        ["new_total"] = new Money(100m) 
    };
    context.Initialize(new List<Entity> { proyecto });

    var nuevoGasto = new Entity("new_gasto") { 
        ["new_importegasto"] = new Money(50m), 
        ["new_proyectoid"] = proyecto.ToEntityReference() 
    };

    var pluginContext = context.GetDefaultPluginContext();
    pluginContext.InputParameters["Target"] = nuevoGasto;

    // ACT: Ejecutamos el plugin sin salir de Visual Studio
    context.ExecutePluginWith<ActualizarTotalProyectoPlugin>(pluginContext);

    // ASSERT: Verificamos que el total en memoria ahora es 150€
    var proyectoFinal = context.CreateQuery("new_proyecto").FirstOrDefault();
    Assert.AreEqual(150m, ((Money)proyectoFinal["new_total"]).Value);
}
```
## 5. BONUS DE EXPERTO: LO QUE NADIE TE CUENTA

Si quieres dominar el testing en Dataverse, ten en cuenta estos tres puntos clave que marcan la diferencia entre un dev junior y un perfil senior:

### Unit Test vs. Integration Test
FakeXrmEasy es para tests unitarios (rápido, en memoria, sin internet). Si necesitas probar que una consulta **FetchXML** compleja funciona contra el motor real de SQL de Microsoft, usa `XrmRealContext`.

### El "Clock Proxy"
Si tu lógica depende de `DateTime.Now`, tus tests fallarán según el día que los ejecutes. FakeXrmEasy permite "congelar" el tiempo con `context.SetClock(new DateTime(2026, 1, 1))`. Imprescindible para testear SLAs y expiraciones.

### Pipeline Stages
No olvides setear el `Stage` en tu `PluginContext`. Un plugin que debe ser `Post-Operation (40)` podría comportarse distinto si el test lo ejecuta por defecto como otro stage. Sé siempre explícito con el Stage en tus unit tests.

---

## CONCLUSIÓN

Dejar de testear a ciegas no es solo una cuestión de comodidad; es una cuestión de **profesionalidad y ética técnica**. Implementar un flujo de Unit Testing separa a los implementadores que "hacen que funcione" de los arquitectos que construyen software robusto, mantenible y escalable.