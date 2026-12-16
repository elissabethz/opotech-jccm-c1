window.TEMARIO_ESP_2 = [
  {
    id: "esp-15",
    block: "esp",
    num: 15,
    title: "Diseño de Bases de Datos: Modelo Entidad-Relación, Relacional y Normalización",
    epigrafe: "Bases de datos. Conceptos y arquitectura. El modelo entidad-relación. El modelo relacional. Normalización.",
    sections: [
      {
        heading: "1. Arquitectura ANSI-SPARC en Tres Niveles",
        content: `<p>Los Sistemas Gestores de Bases de Datos (SGBD) siguen la arquitectura estándar <strong>ANSI/X3/SPARC</strong> para garantizar la <strong>independencia lógica y física de los datos</strong>:</p>
        <ul>
          <li><strong>Nivel Externo (Vistas de usuario):</strong> Describe la parte de la base de datos relevante para cada grupo de usuarios ocultando el resto (seguridad y simplicidad).</li>
          <li><strong>Nivel Conceptual (Esquema lógico global):</strong> Describe la estructura de toda la base de datos para la comunidad de usuarios (entidades, atributos, relaciones, restricciones de integridad) sin detalles físicos de almacenamiento.</li>
          <li><strong>Nivel Interno (Esquema físico):</strong> Describe el almacenamiento físico real en disco (ficheros, índices B+, particiones, compresión, bloques).</li>
          <li><strong>Independencia Lógica:</strong> Capacidad de modificar el esquema conceptual (añadir una columna o tabla) sin tener que reescribir los esquemas externos ni las aplicaciones.</li>
          <li><strong>Independencia Física:</strong> Capacidad de modificar el esquema interno (crear un índice o cambiar de disco) sin alterar el esquema conceptual.</li>
        </ul>`
      },
      {
        heading: "2. Modelo Entidad-Relación (E-R) y Modelo Relacional (Codd)",
        content: `<ul>
          <li><strong>Modelo Entidad-Relación (Peter Chen):</strong>
            <ul>
              <li><em>Entidades fuertes vs. débiles:</em> Las débiles dependen existencialmente (o por identificación) de una entidad fuerte propietaria.</li>
              <li><em>Atributos:</em> Simples/compuestos, monovaluados/multivaluados, almacenados/derivados (calculables, como la edad a partir de la fecha de nacimiento).</li>
              <li><em>Cardinalidades de interrelación:</em> <strong>1:1</strong>, <strong>1:N</strong> y <strong>N:M</strong> (estas últimas generan siempre una tabla intermedia propia en el paso a tablas).</li>
              <li><em>E-R Extendido:</em> Generalización / Especialización (jerarquías <em>Is-A</em>: total/parcial y exclusiva/solapada) y Agregación.</li>
            </ul>
          </li>
          <li><strong>Modelo Relacional (E.F. Codd):</strong>
            <ul>
              <li><em>Terminología:</em> Relación (tabla), Tupla (fila), Atributo (columna), Dominio (valores permitidos), <strong>Grado</strong> (número de atributos/columnas) y <strong>Cardinalidad</strong> (número de tuplas/filas).</li>
              <li><em>Claves:</em> Superclave, Clave Candidata (superclave mínima), <strong>Clave Primaria (PK)</strong> (elegida entre candidatas; no admite valores <code>NULL</code> ni duplicados), Clave Alternativa y <strong>Clave Ajena / Foránea (FK)</strong> (garantiza la <strong>integridad referencial</strong>: su valor debe coincidir con una PK existente o ser <code>NULL</code>).</li>
            </ul>
          </li>
        </ul>`
      },
      {
        heading: "3. Formas Normales (1FN, 2FN, 3FN, FNBC, 4FN)",
        content: `<table class="data-table">
          <thead><tr><th>Forma Normal</th><th>Condición Exigida y Anomalía que Elimina</th></tr></thead>
          <tbody>
            <tr><td><strong>Primera Forma Normal (1FN)</strong></td><td>Todos los atributos contienen <strong>valores atómicos e indivisibles</strong> (se eliminan grupos repetitivos y atributos multivaluados).</td></tr>
            <tr><td><strong>Segunda Forma Normal (2FN)</strong></td><td>Está en 1FN y todo atributo no primo tiene <strong>dependencia funcional completa</strong> respecto a toda la clave primaria (elimina dependencias parciales cuando la PK es compuesta).</td></tr>
            <tr><td><strong>Tercera Forma Normal (3FN)</strong></td><td>Está en 2FN y ningún atributo no primo depende <strong>transitivamente</strong> de la clave primaria ($A \\rightarrow B \\rightarrow C$).</td></tr>
            <tr><td><strong>Forma Normal de Boyce-Codd (FNBC)</strong></td><td>Versión estricta de 3FN: para toda dependencia funcional no trivial $X \\rightarrow Y$, el determinante $X$ debe ser una <strong>superclave</strong>.</td></tr>
            <tr><td><strong>Cuarta Forma Normal (4FN)</strong></td><td>Está en FNBC y no existen <strong>dependencias multivaluadas</strong> no triviales independientes entre sí.</td></tr>
          </tbody>
        </table>`
      }
    ],
    examTips: `<ul>
      <li><strong>Grado vs Cardinalidad en una tabla relacional:</strong> <strong>Grado</strong> = número de columnas (atributos); <strong>Cardinalidad</strong> = número de filas (tuplas).</li>
      <li><strong>Regla de oro de Normalización:</strong> 2FN elimina <em>dependencias parciales</em> (de parte de una clave compuesta); 3FN elimina <em>dependencias transitivas</em> entre atributos no clave.</li>
      <li><strong>Integridad de Entidad vs Referencial:</strong> Integridad de entidad prohíbe valores <code>NULL</code> en la Clave Primaria; integridad referencial regula los valores de la Clave Ajena.</li>
    </ul>`,
    questions: [
      {
        q: "En el modelo relacional, ¿qué término designa al número de atributos (columnas) que posee una relación o tabla?",
        options: ["Cardinalidad", "Grado", "Dominio", "Tupla"],
        answer: 1,
        explanation: "En el modelo relacional de Codd, el Grado es el número de atributos (columnas) de una relación, mientras que la Cardinalidad es el número de tuplas (filas)."
      },
      {
        q: "¿Qué condición adicional exige la Tercera Forma Normal (3FN) respecto a una relación que ya se encuentra en Segunda Forma Normal (2FN)?",
        options: ["Que todos los atributos sean atómicos", "Que no existan dependencias funcionales transitivas de atributos no primos respecto a la clave primaria", "Que no existan dependencias multivaluadas", "Que la clave primaria esté formada por un único atributo"],
        answer: 1,
        explanation: "La 3FN exige estar en 2FN y que ningún atributo no clave dependa transitivamente de la clave primaria a través de otro atributo no clave."
      },
      {
        q: "En la arquitectura ANSI-SPARC de un SGBD, ¿qué propiedad permite modificar la estructura lógica global de la base de datos (por ejemplo, añadir una nueva tabla o columna) sin tener que modificar los programas de aplicación ni las vistas de usuario?",
        options: ["Independencia física", "Independencia lógica", "Integridad referencial", "Atomicidad transaccional"],
        answer: 1,
        explanation: "La independencia lógica desacopla el nivel conceptual del nivel externo, evitando que los cambios en el esquema lógico afecten a las vistas y aplicaciones."
      }
    ]
  },
  {
    id: "esp-16",
    block: "esp",
    num: 16,
    title: "Administración de Sistemas Gestores de Bases de Datos (SGBD)",
    epigrafe: "Sistemas gestores de bases de datos. Administración, seguridad, optimización y concurrencia.",
    sections: [
      {
        heading: "1. Transacciones y Propiedades ACID",
        content: `<p>Una <strong>transacción</strong> es una unidad lógica de trabajo compuesta por una o varias operaciones de base de datos que debe cumplir las 4 propiedades <strong>ACID</strong>:</p>
        <ul>
          <li><strong>Atomicidad (Atomicity):</strong> Principio de <em>"todo o nada"</em>: o se ejecutan todas las operaciones de la transacción con éxito (<code>COMMIT</code>), o no se aplica ninguna deshaciendo los cambios parciales (<code>ROLLBACK</code>) mediante el registro de transacciones (<em>Undo/Redo Log</em>).</li>
          <li><strong>Consistencia (Consistency):</strong> La transacción lleva la base de datos de un estado válido a otro estado válido respetando todas las reglas de integridad (PK, FK, <code>CHECK</code>, disparadores).</li>
          <li><strong>Aislamiento (Isolation):</strong> La ejecución concurrente de múltiples transacciones produce el mismo resultado que si se hubieran ejecutado de forma secuencial, evitando interferencias mutuas.</li>
          <li><strong>Durabilidad (Durability):</strong> Una vez confirmada la transacción (<code>COMMIT</code>), sus efectos persisten de forma permanente incluso ante un fallo eléctrico o caída del sistema (garantizado por escritura previa en log: <em>Write-Ahead Logging - WAL</em>).</li>
        </ul>`
      },
      {
        heading: "2. Control de Concurrencia y Niveles de Aislamiento ANSI SQL",
        content: `<p>La ejecución concurrente sin control puede generar tres anomalías de lectura: <strong>Lectura sucia (Dirty Read)</strong> (leer datos aún no confirmados por otra transacción), <strong>Lectura no repetible (Non-Repeatable Read)</strong> (leer dos veces la misma fila y obtener valores distintos porque otra transacción la modificó y confirmó) y <strong>Lectura fantasma (Phantom Read)</strong> (ejecutar dos veces una consulta con rango y que aparezcan nuevas filas insertadas por otra transacción).</p>
        <table class="data-table">
          <thead><tr><th>Nivel de Aislamiento</th><th>Dirty Read</th><th>Non-Repeatable Read</th><th>Phantom Read</th></tr></thead>
          <tbody>
            <tr><td><strong>READ UNCOMMITTED</strong></td><td>Posible</td><td>Posible</td><td>Posible</td></tr>
            <tr><td><strong>READ COMMITTED</strong> (Defecto en Oracle/PostgreSQL)</td><td>Evitada</td><td>Posible</td><td>Posible</td></tr>
            <tr><td><strong>REPEATABLE READ</strong> (Defecto en MySQL InnoDB)</td><td>Evitada</td><td>Evitada</td><td>Posible (evitada en InnoDB por MVCC/Next-Key)</td></tr>
            <tr><td><strong>SERIALIZABLE</strong></td><td>Evitada</td><td>Evitada</td><td>Evitada</td></tr>
          </tbody>
        </table>
        <p><strong>Mecanismos de concurrencia:</strong> Bloqueos compartidos (lectura, <code>S</code>) y exclusivos (escritura, <code>X</code>), protocolo de bloqueo en dos fases (<strong>2PL</strong>), detección/prevención de interbloqueos (<em>Deadlocks</em>) y control de concurrencia multiversión (<strong>MVCC</strong>, donde los lectores no bloquean a los escritores).</p>`
      },
      {
        heading: "3. Optimización, Índices y Particionado",
        content: `<ul>
          <li><strong>Índices:</strong> Aceleran las búsquedas (<code>SELECT</code>, <code>JOIN</code>, <code>WHERE</code>) a costa de penalizar ligeramente las escrituras (<code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>) y ocupar espacio. Tipos: <em>B-Tree / B+Tree</em> (por defecto, ideales para igualdad y rangos), <em>Hash</em> (solo igualdad exacta <code>=</code>), <em>Bitmap</em> (baja cardinalidad, típicos en Data Warehouse) y <em>Full-Text</em>.</li>
          <li><strong>Plan de Ejecución (<code>EXPLAIN</code>):</strong> El optimizador basado en costes (CBO) decide si realizar un recorrido completo de tabla (<em>Full Table Scan</em>) o usar índices (<em>Index Seek/Scan</em>) y qué algoritmo de unión aplicar (<em>Nested Loops</em>, <em>Hash Join</em>, <em>Merge Join</em>).</li>
          <li><strong>Particionado de tablas:</strong> División física de tablas muy grandes en segmentos más manejables manteniendo una única tabla lógica: por <strong>Rango</strong> (fechas), por <strong>Lista</strong> (provincias) o por <strong>Hash</strong>.</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Regla mnemotécnica niveles de aislamiento:</strong> <em>Read Uncommitted</em> (no evita nada) → <em>Read Committed</em> (evita 1: Dirty) → <em>Repeatable Read</em> (evita 2: Dirty + Non-repeatable) → <em>Serializable</em> (evita las 3).</li>
      <li><strong>Protocolo WAL (Write-Ahead Logging):</strong> Garantiza la <strong>Atomicidad y Durabilidad</strong> escribiendo primero los cambios en el archivo de log secuencial antes de volcar las páginas de datos a disco.</li>
    </ul>`,
    questions: [
      {
        q: "¿Qué propiedad ACID garantiza que los cambios realizados por una transacción confirmada (COMMIT) permanezcan guardados incluso si se produce un corte de suministro eléctrico inmediatamente después?",
        options: ["Atomicidad", "Consistencia", "Aislamiento", "Durabilidad"],
        answer: 3,
        explanation: "La Durabilidad asegura la persistencia permanente de las transacciones confirmadas mediante registros de transacciones (WAL) en almacenamiento no volátil."
      },
      {
        q: "Según el estándar ANSI SQL, ¿cuál es el nivel de aislamiento mínimo necesario para evitar tanto las lecturas sucias (Dirty Reads) como las lecturas no repetibles (Non-Repeatable Reads)?",
        options: ["READ UNCOMMITTED", "READ COMMITTED", "REPEATABLE READ", "AUTOCOMMIT"],
        answer: 2,
        explanation: "READ COMMITTED evita solo las lecturas sucias; REPEATABLE READ evita lecturas sucias y lecturas no repetibles; SERIALIZABLE evita además las lecturas fantasma."
      },
      {
        q: "¿Qué tipo de índice de base de datos está especialmente indicado para columnas de muy baja cardinalidad (pocos valores distintos, como sexo o provincia) en entornos analíticos de solo lectura?",
        options: ["Índice Hash", "Índice Bitmap (mapa de bits)", "Índice Espacial R-Tree", "Índice Único compuesto"],
        answer: 1,
        explanation: "Los índices Bitmap representan cada valor distinto mediante vectores de bits y permiten combinar múltiples condiciones WHERE con operaciones lógicas rápidas."
      }
    ]
  },
  {
    id: "esp-17",
    block: "esp",
    num: 17,
    title: "El Lenguaje SQL y Principales SGBD (Oracle, SQL Server, MySQL/PostgreSQL)",
    epigrafe: "El lenguaje SQL. Tipos de sentencias. Sistemas gestores de bases de datos comerciales y libres: Oracle, SQL Server, MySQL.",
    sections: [
      {
        heading: "1. Sublenguajes del Estándar SQL",
        content: `<table class="data-table">
          <thead><tr><th>Sublenguaje</th><th>Sentencias Principales</th><th>Función</th></tr></thead>
          <tbody>
            <tr><td><strong>DDL</strong> (Data Definition Language)</td><td><code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>, <code>TRUNCATE</code>, <code>RENAME</code></td><td>Define y modifica la estructura de los objetos de la BD (tablas, vistas, índices, esquemas). Ejecutan <code>COMMIT</code> implícito.</td></tr>
            <tr><td><strong>DML</strong> (Data Manipulation Language)</td><td><code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>, <code>MERGE</code></td><td>Consulta y manipula los datos contenidos en las tablas.</td></tr>
            <tr><td><strong>DCL</strong> (Data Control Language)</td><td><code>GRANT</code>, <code>REVOKE</code></td><td>Gestiona permisos y privilegios de acceso a los objetos de la base de datos.</td></tr>
            <tr><td><strong>TCL</strong> (Transaction Control Language)</td><td><code>COMMIT</code>, <code>ROLLBACK</code>, <code>SAVEPOINT</code>, <code>SET TRANSACTION</code></td><td>Controla la confirmación, reversión y puntos de guardado de las transacciones.</td></tr>
          </tbody>
        </table>`
      },
      {
        heading: "2. Orden Lógico de Ejecución de una Consulta SELECT y Cláusulas Clave",
        content: `<p>Aunque una consulta SQL se escribe empezando por <code>SELECT</code>, el motor la evalúa en este <strong>orden lógico estricto</strong>:</p>
        <ol>
          <li><code>FROM</code> y <code>JOIN</code> (<code>INNER</code>, <code>LEFT/RIGHT/FULL OUTER</code>, <code>CROSS</code>): Determina el conjunto origen de filas.</li>
          <li><code>WHERE</code>: Filtra filas individuales <strong>antes</strong> de agrupar (no admite funciones de agregación como <code>SUM()</code> o <code>COUNT()</code>).</li>
          <li><code>GROUP BY</code>: Agrupa las filas por las columnas indicadas.</li>
          <li><code>HAVING</code>: Filtra los <strong>grupos</strong> resultantes tras aplicar funciones de agregación (<code>COUNT(*) > 5</code>).</li>
          <li><code>SELECT</code> (y <code>DISTINCT</code>): Proyecta las columnas y calcula expresiones.</li>
          <li><code>ORDER BY</code>: Ordena el resultado final (<code>ASC</code> por defecto, <code>DESC</code>).</li>
          <li><code>LIMIT / OFFSET</code> (o <code>FETCH FIRST N ROWS ONLY</code>): Pagina y limita las filas devueltas.</li>
        </ol>
        <p><strong>Operadores de conjuntos:</strong> <code>UNION</code> (une resultados eliminando duplicados), <code>UNION ALL</code> (une conservando duplicados, más rápido), <code>INTERSECT</code> (filas comunes) y <code>EXCEPT / MINUS</code> (filas de la primera que no están en la segunda).</p>
        <p><strong>DELETE vs. TRUNCATE vs. DROP:</strong> <code>DELETE</code> es DML (borra fila a fila, admite <code>WHERE</code>, genera log completo y permite <code>ROLLBACK</code>); <code>TRUNCATE</code> es DDL (vacía toda la tabla liberando espacio instantáneamente, reinicia contadores autoincrementales y no admite <code>WHERE</code>); <code>DROP</code> elimina tanto los datos como la propia estructura de la tabla.</p>`
      },
      {
        heading: "3. Principales SGBD Relacionales y NoSQL",
        content: `<ul>
          <li><strong>Oracle Database:</strong> SGBD comercial líder empresarial; lenguaje procedimental <strong>PL/SQL</strong>; arquitectura basada en instancia (memoria <strong>SGA</strong> + procesos en segundo plano) y base de datos física (<em>Tablespaces</em>, <em>Datafiles</em>, <em>Control Files</em>, <em>Redo Log Files</em>).</li>
          <li><strong>Microsoft SQL Server:</strong> Lenguaje procedimental <strong>Transact-SQL (T-SQL)</strong>; integración nativa con Active Directory y Windows/Linux.</li>
          <li><strong>MySQL / MariaDB:</strong> SGBD open source muy extendido en web; arquitectura modular de motores de almacenamiento: <strong>InnoDB</strong> (motor por defecto, soporta transacciones ACID, claves foráneas y bloqueo a nivel de fila) frente al antiguo <em>MyISAM</em> (sin transacciones ni FK).</li>
          <li><strong>PostgreSQL:</strong> SGBD objeto-relacional open source avanzado (lenguaje <strong>PL/pgSQL</strong>, soporte nativo JSONB, índices GIN/GiST, MVCC puro).</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>WHERE vs HAVING:</strong> <code>WHERE</code> filtra filas antes de agrupar; <code>HAVING</code> filtra grupos después del <code>GROUP BY</code>.</li>
      <li><strong>UNION vs UNION ALL:</strong> <code>UNION</code> elimina duplicados (ordena/deduplica); <code>UNION ALL</code> mantiene todas las filas y es mucho más rápido.</li>
      <li><strong>Motor de almacenamiento MySQL:</strong> <strong>InnoDB</strong> soporta ACID y claves foráneas; MyISAM no.</li>
    </ul>`,
    questions: [
      {
        q: "¿Cuál es la diferencia fundamental entre las cláusulas WHERE y HAVING en una sentencia SQL SELECT?",
        options: ["WHERE solo funciona con textos y HAVING con números", "WHERE filtra filas individuales antes de la agrupación (GROUP BY), mientras que HAVING filtra grupos resultantes tras aplicar funciones de agregación", "HAVING se ejecuta antes que la cláusula FROM", "No existe diferencia, ambas son intercambiables"],
        answer: 1,
        explanation: "WHERE actúa sobre filas individuales previas al agrupamiento (y no permite funciones como COUNT o SUM), mientras que HAVING filtra los grupos generados por GROUP BY."
      },
      {
        q: "¿A qué sublenguaje de SQL pertenece la sentencia TRUNCATE TABLE?",
        options: ["DML (Data Manipulation Language)", "DDL (Data Definition Language)", "DCL (Data Control Language)", "TCL (Transaction Control Language)"],
        answer: 1,
        explanation: "TRUNCATE TABLE es una sentencia DDL que vacía la tabla desasignando sus páginas de datos de forma rápida y realizando un COMMIT implícito."
      },
      {
        q: "¿Qué motor de almacenamiento de MySQL proporciona soporte completo para transacciones ACID, integridad referencial mediante claves foráneas y bloqueo a nivel de fila?",
        options: ["MyISAM", "InnoDB", "MEMORY", "CSV"],
        answer: 1,
        explanation: "InnoDB es el motor transaccional por defecto de MySQL, con cumplimiento ACID, claves foráneas y recuperación ante fallos."
      }
    ]
  },
  {
    id: "esp-18",
    block: "esp",
    num: 18,
    title: "Conectividad a Bases de Datos: ODBC, JDBC y Acceso a Datos",
    epigrafe: "Acceso a bases de datos. Conectividad: ODBC y JDBC.",
    sections: [
      {
        heading: "1. Arquitectura de ODBC (Open Database Connectivity)",
        content: `<p>Estándar abierto desarrollado por Microsoft (basado en la CLI de SQL Access Group) que permite a cualquier aplicación acceder a distintos SGBD mediante una interfaz C uniforme independiente del motor de base de datos. Consta de <strong>4 componentes</strong>:</p>
        <ol>
          <li><strong>Aplicación cliente:</strong> Invoca funciones de la API ODBC para conectarse, enviar sentencias SQL y recuperar resultados.</li>
          <li><strong>Administrador de Controladores (Driver Manager):</strong> Biblioteca dinámica (<code>odbc32.dll</code> en Windows o <code>unixODBC</code> en Linux) que carga dinámicamente el driver adecuado según el <strong>DSN</strong> (<em>Data Source Name</em>) solicitado.</li>
          <li><strong>Controlador ODBC (Driver):</strong> Biblioteca específica del fabricante del SGBD que traduce las llamadas estándar ODBC al protocolo nativo de red del servidor de base de datos.</li>
          <li><strong>Origen de Datos (Data Source):</strong> Conjunto formado por el SGBD destino, su ubicación de red y los parámetros de conexión configurados (DSN de usuario, DSN de sistema o DSN de archivo).</li>
        </ol>`
      },
      {
        heading: "2. Arquitectura de JDBC (Java Database Connectivity)",
        content: `<p>API estándar de Java (paquetes <code>java.sql</code> y <code>javax.sql</code>) que permite conectar aplicaciones Java con cualquier base de datos relacional. Define <strong>4 tipos de drivers JDBC</strong>:</p>
        <table class="data-table">
          <thead><tr><th>Tipo de Driver</th><th>Nombre y Funcionamiento</th></tr></thead>
          <tbody>
            <tr><td><strong>Tipo 1</strong></td><td><strong>Puente JDBC-ODBC:</strong> Traduce llamadas JDBC a llamadas ODBC locales (obsoleto y eliminado desde Java 8).</td></tr>
            <tr><td><strong>Tipo 2</strong></td><td><strong>API Nativa (parcialmente Java):</strong> Convierte llamadas JDBC a llamadas nativas C/C++ del cliente propietario del SGBD (ej. Oracle OCI). Requiere instalar bibliotecas nativas en el cliente.</td></tr>
            <tr><td><strong>Tipo 3</strong></td><td><strong>Protocolo de Red / Middleware (100% Java):</strong> Envía llamadas JDBC independientes del SGBD a un servidor intermedio (middleware) que las traduce al protocolo específico de cada BD.</td></tr>
            <tr><td><strong>Tipo 4</strong></td><td><strong>Protocolo Nativo (Thin Driver, 100% Java):</strong> El estándar actual. Convierte directamente las llamadas JDBC al protocolo de red propietario del SGBD mediante sockets TCP/IP sin intermediarios ni librerías nativas.</td></tr>
          </tbody>
        </table>`
      },
      {
        heading: "3. Clases Clave de JDBC, PreparedStatement y Pool de Conexiones",
        content: `<ul>
          <li><strong>Flujo básico en JDBC:</strong>
            <ol>
              <li>Obtener conexión mediante <code>DriverManager.getConnection(url, user, pass)</code> o preferiblemente mediante un <code>DataSource</code>.</li>
              <li>Crear sentencia: <code>Statement</code> (SQL estático), <strong><code>PreparedStatement</code></strong> (SQL precompilado con parámetros <code>?</code>) o <code>CallableStatement</code> (ejecución de procedimientos almacenados).</li>
              <li>Ejecutar: <code>executeQuery()</code> (devuelve un <code>ResultSet</code> para <code>SELECT</code>) o <code>executeUpdate()</code> (devuelve entero de filas afectadas para <code>INSERT/UPDATE/DELETE</code>).</li>
              <li>Cerrar recursos (<code>ResultSet</code>, <code>Statement</code>, <code>Connection</code>) con bloque <code>try-with-resources</code>.</li>
            </ol>
          </li>
          <li><strong>Importancia de <code>PreparedStatement</code>:</strong> Precompila el plan de ejecución en el SGBD (mejor rendimiento) y parametriza las entradas escapando caracteres especiales, <strong>previniendo radicalmente ataques de Inyección SQL (SQLi)</strong>.</li>
          <li><strong>Connection Pooling:</strong> Abrir conexiones TCP y autenticar usuarios en cada petición es muy costoso; los pools de conexiones (<strong>HikariCP</strong>, Apache DBCP, c3p0) mantienen un conjunto de conexiones abiertas reutilizables.</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Driver JDBC Tipo 4 (Thin Driver):</strong> Es 100% Java puro y habla directamente el protocolo de red del SGBD sin necesidad de instalar librerías nativas ni middleware.</li>
      <li><strong>Seguridad en JDBC:</strong> Utilizar siempre <strong><code>PreparedStatement</code></strong> con parámetros vinculados (<code>?</code>) en lugar de concatenar cadenas en un <code>Statement</code> para evitar Inyección SQL.</li>
    </ul>`,
    questions: [
      {
        q: "¿Qué tipo de driver JDBC está escrito íntegramente en Java puro y traduce las llamadas JDBC directamente al protocolo de red propietario del SGBD sin requerir librerías nativas en el cliente ni servidores intermedios?",
        options: ["Driver Tipo 1 (Puente JDBC-ODBC)", "Driver Tipo 2 (API Nativa)", "Driver Tipo 3 (Middleware)", "Driver Tipo 4 (Thin / Protocolo Nativo puro Java)"],
        answer: 3,
        explanation: "Los drivers JDBC Tipo 4 son 100% Java y se comunican directamente por red con el SGBD mediante su protocolo nativo, siendo el estándar utilizado en producción."
      },
      {
        q: "¿Qué interfaz de la API JDBC permite precompilar sentencias SQL parametrizadas con signos de interrogación (?) mejorando el rendimiento y previniendo ataques de Inyección SQL?",
        options: ["Statement", "PreparedStatement", "ResultSet", "DriverManager"],
        answer: 1,
        explanation: "PreparedStatement precompila la consulta en el servidor y vincula los parámetros de forma tipada y segura frente a SQL Injection."
      },
      {
        q: "En la arquitectura ODBC, ¿qué componente se encarga de cargar dinámicamente el controlador específico del SGBD en función del DSN configurado?",
        options: ["El Administrador de Controladores (Driver Manager)", "La aplicación cliente directamente", "El kernel del sistema operativo", "El servidor DNS"],
        answer: 0,
        explanation: "El Driver Manager (Administrador de Controladores) actúa como intermediario entre la aplicación y los drivers específicos, cargando el driver asociado al DSN."
      }
    ]
  },
  {
    id: "esp-19",
    block: "esp",
    num: 19,
    title: "Explotación de Sistemas, Monitorización y Planes de Contingencia",
    epigrafe: "Explotación de sistemas. Administración y monitorización. Gestión de incidencias. Planes de contingencia y continuidad de negocio.",
    sections: [
      {
        heading: "1. Explotación de Sistemas y Gestión de Servicios TI (ITIL v4)",
        content: `<p>La explotación garantiza la operación diaria, disponibilidad, rendimiento y soporte de las infraestructuras TIC. En el marco de buenas prácticas <strong>ITIL</strong> se distinguen procesos clave:</p>
        <ul>
          <li><strong>Gestión de Incidentes (Incident Management):</strong> Restablecer la operación normal del servicio lo más rápido posible y minimizar el impacto en el negocio (ej. caída de un servidor web).</li>
          <li><strong>Gestión de Problemas (Problem Management):</strong> Investigar y eliminar la <strong>causa raíz</strong> de uno o más incidentes recurrentes, documentando soluciones temporales (<em>Workarounds</em>) y errores conocidos (<em>Known Errors</em> en la KEDB).</li>
          <li><strong>Gestión de Cambios (Change Enablement):</strong> Controlar el ciclo de vida de todos los cambios en producción (estándar, normales y de emergencia) mediante evaluación de riesgos y aprobación del <strong>CAB</strong> (<em>Change Advisory Board</em>) para evitar interrupciones no planificadas.</li>
          <li><strong>Gestión de Configuración y Activos (CMDB):</strong> Base de datos que registra los Elementos de Configuración (<strong>CI</strong>) y sus relaciones/dependencias.</li>
          <li><strong>Acuerdos de Nivel de Servicio (SLA):</strong> Compromisos formales de disponibilidad y tiempos de respuesta entre proveedor y cliente (ej. disponibilidad del 99,9% equivale a un máximo de 8,76 horas de caída al año).</li>
        </ul>`
      },
      {
        heading: "2. Monitorización, Alta Disponibilidad y Balanceo de Carga",
        content: `<ul>
          <li><strong>Monitorización de Sistemas:</strong> Supervisión proactiva de métricas (CPU, RAM, IOPS disco, latencia red, estado de servicios) mediante agentes o protocolos como <strong>SNMP</strong>, <strong>Prometheus + Grafana</strong>, <strong>Zabbix</strong> o <strong>Nagios</strong>, junto con gestión centralizada de logs (<em>ELK Stack: Elasticsearch, Logstash, Kibana</em> o Syslog).</li>
          <li><strong>Clústeres de Alta Disponibilidad (HA):</strong>
            <ul>
              <li><em>Activo-Pasivo:</em> Un nodo atiende peticiones mientras otro permanece en espera (<em>standby</em>) monitorizando el pulso (<em>heartbeat</em>) para tomar el relevo (<em>failover</em>) si el primario cae.</li>
              <li><em>Activo-Activo:</em> Todos los nodos procesan carga simultáneamente detrás de un <strong>Balanceador de Carga</strong> (HAProxy, NGINX, F5) que reparte tráfico (Round Robin, Least Connections, IP Hash).</li>
            </ul>
          </li>
        </ul>`
      },
      {
        heading: "3. Continuidad de Negocio (BCP) y Recuperación ante Desastres (DRP)",
        content: `<p>Un <strong>Plan de Contingencia / DRP (Disaster Recovery Plan)</strong> define los procedimientos técnicos para recuperar la infraestructura TIC tras un incidente grave, guiado por dos métricas críticas obtenidas del <strong>BIA (Business Impact Analysis)</strong>:</p>
        <table class="data-table">
          <thead><tr><th>Métrica</th><th>Significado</th><th>Qué Determina</th></tr></thead>
          <tbody>
            <tr><td><strong>RTO</strong> (Recovery Time Objective)</td><td><strong>Tiempo Objetivo de Recuperación:</strong> Tiempo máximo tolerable que un sistema puede permanecer caído tras un desastre antes de causar daños inaceptables.</td><td>Determina la velocidad de restauración y la arquitectura de respaldo (clúster activo, sitio caliente).</td></tr>
            <tr><td><strong>RPO</strong> (Recovery Point Objective)</td><td><strong>Punto Objetivo de Recuperación:</strong> Cantidad máxima de datos (medida en tiempo) que la organización puede permitirse perder entre el último respaldo y el fallo.</td><td>Determina la frecuencia de las copias de seguridad o replicación (ej. RPO = 15 min exige logs/snapshots cada 15 min; RPO = 0 exige replicación síncrona).</td></tr>
          </tbody>
        </table>
        <p><strong>Tipos de centros de respaldo (Sites):</strong> <em>Cold Site</em> (sala acondicionada con electricidad y red, sin servidores instalados; barato, RTO alto), <em>Warm Site</em> (hardware instalado pero sin datos actualizados en tiempo real) y <em>Hot Site</em> (réplica exacta en tiempo real lista para conmutar al instante; caro, RTO y RPO cercanos a cero).</p>`
      }
    ],
    examTips: `<ul>
      <li><strong>Incidente vs Problema (ITIL):</strong> El <strong>Incidente</strong> busca restaurar el servicio cuanto antes; el <strong>Problema</strong> busca encontrar y erradicar la <strong>causa raíz</strong>.</li>
      <li><strong>RTO vs RPO (Pregunta fija de examen):</strong> <strong>RTO</strong> = tiempo máximo de caída (<em>Time</em>); <strong>RPO</strong> = pérdida máxima de datos medida hacia atrás desde el fallo (<em>Point</em>).</li>
    </ul>`,
    questions: [
      {
        q: "En un Plan de Continuidad de Negocio y Recuperación ante Desastres (DRP), ¿qué parámetro mide la cantidad máxima de pérdida de datos tolerable (expresada en tiempo) desde la última copia o replicación hasta el momento del fallo?",
        options: ["RTO (Recovery Time Objective)", "RPO (Recovery Point Objective)", "MTBF (Mean Time Between Failures)", "SLA (Service Level Agreement)"],
        answer: 1,
        explanation: "El RPO (Recovery Point Objective) indica el punto temporal al que deben recuperarse los datos, determinando por tanto la frecuencia máxima admisible entre copias de seguridad."
      },
      {
        q: "Según las buenas prácticas de gestión de servicios TI (ITIL), ¿cuál es el objetivo principal del proceso de Gestión de Incidentes?",
        options: ["Investigar en profundidad la causa raíz de los fallos recurrentes", "Restablecer la operación normal del servicio lo más rápido posible minimizando el impacto negativo", "Aprobar los cambios estructurales en el entorno de producción", "Negociar los contratos con proveedores externos"],
        answer: 1,
        explanation: "La Gestión de Incidentes prioriza la rápida restauración del servicio al usuario, mientras que la investigación de la causa raíz corresponde a la Gestión de Problemas."
      },
      {
        q: "¿Cómo se denomina el centro de respaldo alternativo que dispone únicamente de infraestructura básica (local, climatización, electricidad y conectividad) pero carece de servidores instalados y datos cargados previamente?",
        options: ["Hot Site (Sitio caliente)", "Warm Site (Sitio templado)", "Cold Site (Sitio frío)", "Mirror Site"],
        answer: 2,
        explanation: "Un Cold Site cuenta solo con el espacio físico y suministros básicos; requiere instalar hardware y restaurar copias desde cero, implicando un RTO elevado."
      }
    ]
  },
  {
    id: "esp-20",
    block: "esp",
    num: 20,
    title: "Copias de Seguridad, Sistemas de Archivos y Firma Electrónica",
    epigrafe: "Sistemas de archivos y copias de seguridad. Criptografía y firma electrónica. Certificados digitales.",
    sections: [
      {
        heading: "1. Estrategias de Copias de Seguridad (Backup) y Regla 3-2-1",
        content: `<table class="data-table">
          <thead><tr><th>Tipo de Backup</th><th>Qué Copia</th><th>Velocidad Copia vs. Restauración</th></tr></thead>
          <tbody>
            <tr><td><strong>Completa (Full)</strong></td><td>Todos los archivos seleccionados íntegramente, desactivando el bit de archivo (<em>archive bit</em>).</td><td>Copia <strong>lenta</strong> y ocupa mucho espacio; restauración <strong>muy rápida</strong> (1 único juego).</td></tr>
            <tr><td><strong>Incremental</strong></td><td>Solo los archivos creados o modificados desde la <strong>última copia de cualquier tipo</strong> (completa o incremental anterior), desactivando el bit de archivo.</td><td>Copia <strong>muy rápida</strong> y mínimo espacio; restauración <strong>lenta</strong> (requiere la última completa + <strong>todas</strong> las incrementales posteriores en orden).</td></tr>
            <tr><td><strong>Diferencial</strong></td><td>Todos los archivos creados o modificados desde la <strong>última copia completa</strong> (NO desactiva el bit de archivo).</td><td>Velocidad y tamaño intermedios (crece cada día); restauración <strong>rápida</strong> (requiere solo la última completa + la <strong>última diferencial</strong>).</td></tr>
          </tbody>
        </table>
        <p><strong>Regla 3-2-1 de Backup:</strong> Mantener al menos <strong>3 copias</strong> de los datos, en <strong>2 soportes/medios distintos</strong>, con al menos <strong>1 copia fuera de las instalaciones</strong> (off-site / nube inmutable frente a ransomware).</p>`
      },
      {
        heading: "2. Criptografía Simétrica, Asimétrica y Funciones Hash",
        content: `<ul>
          <li><strong>Criptografía Simétrica (Clave Secreta):</strong> Utiliza la <strong>misma clave</strong> para cifrar y descifrar. Muy rápida para grandes volúmenes de datos, pero presenta el problema de distribución segura de la clave. Algoritmos: <strong>AES</strong> (128, 192, 256 bits —estándar actual—), ChaCha20, 3DES (obsoleto).</li>
          <li><strong>Criptografía Asimétrica (Clave Pública):</strong> Utiliza un <strong>par de claves matemáticamente vinculadas</strong>: una <em>Clave Pública</em> (distribuible) y una <em>Clave Privada</em> (secreta en poder exclusivo del titular). Lo cifrado con una solo se descifra con la otra. Algoritmos: <strong>RSA</strong> (2048/4096 bits, basado en factorización de primos), <strong>ECC</strong> (Curvas Elípticas —misma seguridad con claves mucho más cortas, ej. 256 bits—), Diffie-Hellman (intercambio seguro de claves).</li>
          <li><strong>Criptografía Híbrida (Sobre Digital):</strong> Combina ambas: cifra los datos con una clave simétrica aleatoria de sesión (AES) y cifra esa clave simétrica con la clave pública del destinatario (RSA/ECC). Usada en TLS/HTTPS, PGP y S/MIME.</li>
          <li><strong>Funciones Hash (Resumen):</strong> Funciones unidireccionales deterministas que transforman un mensaje de longitud arbitraria en un resumen fijo (<em>digest</em>) resistente a colisiones. Garantizan <strong>integridad</strong>. Algoritmos seguros: <strong>SHA-256, SHA-384, SHA-512 (familia SHA-2) y SHA-3</strong>. (MD5 y SHA-1 son inseguros por colisiones).</li>
        </ul>`
      },
      {
        heading: "3. Firma Electrónica, Certificados Digitales (X.509) y Reglamento eIDAS",
        content: `<ul>
          <li><strong>Mecanismo de Firma Digital:</strong>
            <ol>
              <li>El emisor calcula el <strong>hash</strong> del documento (ej. SHA-256).</li>
              <li>El emisor cifra ese hash con su <strong>Clave Privada</strong> (generando la firma).</li>
              <li>El receptor descifra la firma con la <strong>Clave Pública</strong> del emisor y compara el hash obtenido con el hash calculado sobre el documento recibido. Garantiza <strong>Autenticidad, Integridad y No Repudio</strong>.</li>
            </ol>
          </li>
          <li><strong>Infraestructura de Clave Pública (PKI) y Certificados X.509 v3:</strong> Un certificado vincula una clave pública con la identidad de su titular mediante la firma de una <strong>Autoridad de Certificación (CA)</strong> (ej. FNMT, DNIe). La validez del certificado se comprueba mediante listas de revocación (<strong>CRL</strong>) o en tiempo real mediante el protocolo <strong>OCSP</strong> (<em>Online Certificate Status Protocol</em>).</li>
          <li><strong>Tipos de Firma según Reglamento (UE) 910/2014 (eIDAS) y Ley 6/2020:</strong>
            <ul>
              <li><em>Firma electrónica simple:</em> Datos electrónicos asociados lógicamente a otros.</li>
              <li><em>Firma electrónica avanzada:</em> Vinculada al firmante de manera única, permite identificarlo, creada con datos bajo su control exclusivo y detecta cualquier modificación ulterior.</li>
              <li><em>Firma electrónica cualificada:</em> Firma electrónica avanzada creada mediante un <strong>dispositivo cualificado de creación de firmas (QSCD)</strong> (ej. DNIe o tarjeta criptográfica) y basada en un <strong>certificado cualificado</strong>. Tiene el <strong>mismo efecto jurídico que la firma manuscrita</strong>.</li>
            </ul>
          </li>
          <li><strong>Formatos de firma electrónica en la Administración (ENI):</strong> <strong>XAdES</strong> (XML), <strong>CAdES</strong> (binario CMS) y <strong>PAdES</strong> (PDF). Herramienta estándar del Estado: <strong>AutoFirma</strong> y plataforma <strong>@firma</strong>.</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Incremental vs Diferencial:</strong> Para restaurar un sistema con copia completa el domingo y copias diarias hasta el jueves: con <strong>incremental</strong> necesitas domingo + lunes + martes + miércoles + jueves (5 cintas); con <strong>diferencial</strong> necesitas solo domingo + jueves (2 cintas).</li>
      <li><strong>Firma digital:</strong> Se cifra el hash con la <strong>clave privada del emisor</strong> (no con la del receptor; con la pública del receptor se cifra para confidencialidad).</li>
      <li><strong>OCSP vs CRL:</strong> OCSP consulta el estado de revocación de un certificado en tiempo real; CRL descarga una lista periódica completa.</li>
    </ul>`,
    questions: [
      {
        q: "Si realizamos una copia de seguridad completa el domingo y copias diarias de lunes a jueves, ¿cuántos juegos de copia necesitaremos para restaurar todo el sistema el viernes si la estrategia diaria empleada fue DIFERENCIAL?",
        options: ["Únicamente la copia diferencial del jueves", "La copia completa del domingo y la copia diferencial del jueves (2 juegos)", "La copia completa del domingo y todas las copias de lunes a jueves (5 juegos)", "Únicamente la copia completa del domingo"],
        answer: 1,
        explanation: "La copia diferencial acumula todos los cambios realizados desde la última copia completa, por lo que para restaurar solo se necesita la última completa más la última diferencial."
      },
      {
        q: "En el proceso criptográfico de firma digital de un documento electrónico, ¿con qué clave cifra el emisor el resumen (hash) del documento?",
        options: ["Con la clave pública del receptor", "Con su propia clave privada", "Con la clave pública de la Autoridad de Certificación", "Con una clave simétrica compartida"],
        answer: 1,
        explanation: "El firmante cifra el hash con su clave privada para que cualquier receptor pueda verificar su autenticidad e integridad descifrándolo con la clave pública del firmante."
      },
      {
        q: "¿Qué protocolo permite comprobar en tiempo real si un certificado digital X.509 ha sido revocado antes de su fecha de caducidad sin tener que descargar listas completas?",
        options: ["LDAP", "OCSP (Online Certificate Status Protocol)", "SMTP", "SNMP"],
        answer: 1,
        explanation: "OCSP permite consultar en línea y en tiempo real a un servidor responder el estado (bueno, revocado o desconocido) de un certificado concreto."
      }
    ]
  },
  {
    id: "esp-21",
    block: "esp",
    num: 21,
    title: "Redes de Área Local (LAN), Ethernet, VLAN y Wi-Fi",
    epigrafe: "Redes de área local (LAN). Tipologías y medios de transmisión. Dispositivos de interconexión. Redes inalámbricas.",
    sections: [
      {
        heading: "1. Topologías, Medios de Transmisión y Cableado Estructurado",
        content: `<ul>
          <li><strong>Topologías físicas y lógicas:</strong> Estrella extendida (estándar actual con switches), Bus, Anillo, Malla (Mesh: total o parcial, máxima tolerancia a fallos) y Árbol.</li>
          <li><strong>Par Trenzado (Estándar TIA/EIA-568):</strong> Conectores <strong>RJ-45</strong>. Tipos: UTP (sin apantallar), FTP (pantalla global), STP (par apantallado), S/FTP. Longitud máxima de enlace horizontal: <strong>100 metros</strong> (90 m cable rígido + 10 m latiguillos).
            <ul>
              <li><em>Cat 5e:</em> Hasta 1 Gbps (100 MHz).</li>
              <li><em>Cat 6:</em> 1 Gbps hasta 100 m / 10 Gbps hasta 55 m (250 MHz).</li>
              <li><em>Cat 6A:</em> 10 Gbps hasta 100 m (500 MHz).</li>
            </ul>
            Normas de crimpado: T568A y T568B (cable directo usa la misma norma en ambos extremos; cable cruzado usa T568A en uno y T568B en otro, aunque hoy los puertos modernos soportan <strong>Auto-MDIX</strong>).
          </li>
          <li><strong>Fibra Óptica:</strong> Inmunidad electromagnética total y largas distancias:
            <ul>
              <li><em>Monomodo (SMF):</em> Núcleo muy fino (~9 µm), fuente láser, un único haz de luz, distancias de decenas de kilómetros (conectores habituales: LC, SC azul).</li>
              <li><em>Multimodo (MMF):</em> Núcleo más ancho (50 o 62,5 µm), fuente LED/VCSEL, varios modos de propagación (dispersión modal), distancias cortas dentro de edificios/CPD (hasta ~300-550 m; conectores LC, SC beige/aqua).</li>
            </ul>
          </li>
        </ul>`
      },
      {
        heading: "2. Ethernet (IEEE 802.3), Conmutación (Switches) y VLAN (IEEE 802.1Q)",
        content: `<ul>
          <li><strong>Control de acceso al medio (MAC):</strong> Ethernet cableado clásico usaba <strong>CSMA/CD</strong> (detección de colisiones), hoy innecesario en enlaces punto a punto <strong>Full-Duplex</strong> con switches.</li>
          <li><strong>Dispositivos de interconexión por capa OSI:</strong>
            <ul>
              <li><em>Capa 1 (Física):</em> Hub (concentrador, repite señal a todos los puertos, único dominio de colisión) y Repetidor.</li>
              <li><em>Capa 2 (Enlace):</em> <strong>Switch (conmutador)</strong> (aprende direcciones <strong>MAC</strong> de 48 bits en su tabla CAM; cada puerto es un <strong>dominio de colisión independiente</strong>, pero todos comparten el mismo dominio de difusión salvo que se configuren VLANs).</li>
              <li><em>Capa 3 (Red):</em> <strong>Router (enrutador)</strong> (encamina paquetes IP entre redes distintas y <strong>segmenta dominios de difusión/broadcast</strong>) y Switch Multicapa (L3).</li>
            </ul>
          </li>
          <li><strong>VLAN (IEEE 802.1Q) y STP (IEEE 802.1D / 802.1w):</strong> Las VLAN segmentan lógicamente una red física en múltiples dominios de broadcast aislados añadiendo una etiqueta (<em>Tag</em>) de <strong>4 bytes</strong> en la trama Ethernet (en enlaces <em>Trunk</em> entre switches). El protocolo <strong>Spanning Tree (STP / RSTP)</strong> evita bucles de capa 2 bloqueando enlaces redundantes hasta que se produce un fallo.</li>
        </ul>`
      },
      {
        heading: "3. Redes Inalámbricas Wi-Fi (Familia IEEE 802.11)",
        content: `<ul>
          <li><strong>Método de acceso al medio:</strong> <strong>CSMA/CA</strong> (prevención de colisiones mediante tiempos de espera y RTS/CTS, ya que en radio no se puede detectar colisión mientras se transmite).</li>
          <li><strong>Estándares principales:</strong> 802.11n (Wi-Fi 4, 2.4/5 GHz), 802.11ac (Wi-Fi 5, 5 GHz), <strong>802.11ax (Wi-Fi 6 / 6E</strong>, añade OFDMA y banda de 6 GHz), 802.11be (Wi-Fi 7).</li>
          <li><strong>Seguridad Wi-Fi:</strong> WEP (totalmente roto), WPA (TKIP, obsoleto), <strong>WPA2</strong> (AES-CCMP), <strong>WPA3</strong> (intercambio SAE resistente a ataques de diccionario offline y cifrado individualizado). En entornos corporativos se emplea <strong>WPA2/WPA3-Enterprise con autenticación 802.1X / RADIUS</strong>.</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Dominios de colisión vs difusión:</strong> Un <strong>Switch</strong> separa dominios de colisión (uno por puerto) pero mantiene un único dominio de broadcast (salvo VLANs); un <strong>Router</strong> separa tanto dominios de colisión como de broadcast.</li>
      <li><strong>CSMA/CD vs CSMA/CA:</strong> Ethernet cableado = CSMA/CD (<em>Collision Detection</em>); Wi-Fi 802.11 = CSMA/CA (<em>Collision Avoidance</em>).</li>
      <li><strong>Estándar VLAN:</strong> <strong>IEEE 802.1Q</strong> (etiqueta de 4 bytes / 32 bits con 12 bits para VLAN ID = hasta 4094 VLANs útiles).</li>
    </ul>`,
    questions: [
      {
        q: "¿Qué dispositivo de interconexión de red trabaja en la Capa 2 del modelo OSI, aprende direcciones MAC en su tabla interna y crea un dominio de colisión independiente en cada uno de sus puertos?",
        options: ["Hub (concentrador)", "Switch (conmutador)", "Repetidor", "Módem"],
        answer: 1,
        explanation: "El Switch opera en capa de enlace (Capa 2), filtra tramas según direcciones MAC y aísla cada puerto en su propio dominio de colisión."
      },
      {
        q: "¿Qué estándar IEEE define el etiquetado de tramas Ethernet para implementar redes de área local virtuales (VLAN)?",
        options: ["IEEE 802.11ax", "IEEE 802.1Q", "IEEE 802.3af", "IEEE 802.1X"],
        answer: 1,
        explanation: "IEEE 802.1Q inserta una cabecera de 4 bytes en la trama Ethernet para identificar la VLAN a la que pertenece el tráfico en enlaces troncalizados (Trunk)."
      },
      {
        q: "¿Qué mecanismo de control de acceso al medio utilizan las redes inalámbricas Wi-Fi (IEEE 802.11)?",
        options: ["CSMA/CD (Detección de colisiones)", "CSMA/CA (Prevención de colisiones)", "Paso de testigo (Token Ring)", "TDMA puro"],
        answer: 1,
        explanation: "Las redes inalámbricas emplean CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance) porque una antena no puede escuchar simultáneamente mientras transmite para detectar colisiones."
      }
    ]
  },
  {
    id: "esp-22",
    block: "esp",
    num: 22,
    title: "Redes y Servicios de Comunicaciones: WAN, Enrutamiento y Calidad de Servicio",
    epigrafe: "Redes y servicios de comunicaciones. Redes de área extensa (WAN). Tecnologías de acceso y transporte.",
    sections: [
      {
        heading: "1. Conceptos de Transmisión y Multiplexación",
        content: `<ul>
          <li><strong>Modos de transmisión:</strong> <em>Simplex</em> (unidireccional, ej. TV/radio), <em>Half-Duplex / Semidúplex</em> (bidireccional alterno, ej. walkie-talkie) y <em>Full-Duplex / Dúplex completo</em> (bidireccional simultáneo).</li>
          <li><strong>Conmutación de Circuitos vs. Conmutación de Paquetes:</strong>
            <ul>
              <li><em>Conmutación de circuitos:</em> Establece un camino físico dedicado durante toda la comunicación (telefonía tradicional RDSI/RTB). Ancho de banda reservado aunque haya silencios.</li>
              <li><em>Conmutación de paquetes:</em> Divide los datos en paquetes independientes con cabecera de dirección (Internet/IP). Puede operar en modo <em>datagrama</em> (sin conexión, cada paquete puede seguir rutas distintas) o <em>circuitos virtuales</em> (MPLS).</li>
            </ul>
          </li>
          <li><strong>Técnicas de Multiplexación:</strong> <strong>FDM</strong> (por división en frecuencia), <strong>TDM</strong> (por división en el tiempo) y <strong>WDM / DWDM</strong> (por división en longitud de onda en fibra óptica, permitiendo transmitir decenas de canales láser distintos por una misma fibra).</li>
        </ul>`
      },
      {
        heading: "2. Tecnologías de Redes de Área Extensa (WAN) y Acceso",
        content: `<ul>
          <li><strong>FTTH / PON (GPON / XGS-PON):</strong> Redes ópticas pasivas de acceso de banda ancha hasta el edificio/sede mediante divisores ópticos pasivos (<em>splitters</em>) sin electrónica activa intermedia entre la central (OLT) y el usuario (ONT).</li>
          <li><strong>MPLS (Multiprotocol Label Switching):</strong> Tecnología de transporte WAN de operadores ubicada entre capa 2 y capa 3 (<em>"capa 2.5"</em>) que conmuta paquetes basándose en etiquetas cortas fijas (<em>Labels</em>) en lugar de consultar tablas completas de enrutamiento IP en cada salto, garantizando ingeniería de tráfico y Calidad de Servicio (QoS).</li>
          <li><strong>SD-WAN (Software-Defined WAN):</strong> Desacopla el plano de control del plano de datos en redes WAN corporativas, permitiendo gestionar centralizadamente múltiples enlaces (MPLS, fibra Internet, 5G) y enrutar el tráfico dinámicamente según la aplicación y latencia.</li>
          <li><strong>Redes Móviles (4G LTE y 5G NR):</strong> 5G ofrece tres escenarios clave: <strong>eMBB</strong> (banda ancha móvil ultra rápida), <strong>URLLC</strong> (comunicaciones ultra fiables y de baja latencia < 1 ms) y <strong>mMTC</strong> (comunicaciones masivas tipo máquina / IoT) junto con <em>Network Slicing</em>.</li>
        </ul>`
      },
      {
        heading: "3. Enrutamiento (Routing) y Calidad de Servicio (QoS)",
        content: `<ul>
          <li><strong>Protocolos de Enrutamiento Interior (IGP — dentro de un Sistema Autónomo):</strong>
            <ul>
              <li><em>Vector Distancia:</em> <strong>RIPv2</strong> (métrica: número de saltos, máximo <strong>15 saltos</strong>; 16 = inalcanzable).</li>
              <li><em>Estado de Enlace (Link-State):</em> <strong>OSPF</strong> (construye un mapa topológico completo y calcula el camino más corto mediante el algoritmo de <strong>Dijkstra</strong>; métrica basada en ancho de banda/coste; soporta áreas jerárquicas con Área 0 como backbone) e <strong>IS-IS</strong>.</li>
              <li><em>Híbrido avanzado:</em> EIGRP (Cisco).</li>
            </ul>
          </li>
          <li><strong>Protocolo de Enrutamiento Exterior (EGP — entre Sistemas Autónomos):</strong> <strong>BGP (Border Gateway Protocol, BGP-4)</strong>, el protocolo que sostiene el enrutamiento global de Internet mediante vectores de ruta (<em>Path Vector</em>) y políticas entre AS (puerto TCP 179).</li>
          <li><strong>Calidad de Servicio (QoS):</strong> Modelos <em>IntServ</em> (reserva previa de recursos con RSVP, poco escalable) y <strong>DiffServ</strong> (marca paquetes mediante el campo <strong>DSCP</strong> en la cabecera IP para aplicar colas prioritarias a voz/vídeo frente a tráfico de datos ordinario).</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Algoritmo de OSPF:</strong> Utiliza el algoritmo de camino más corto de <strong>Dijkstra</strong> (SPF).</li>
      <li><strong>Límite de saltos de RIP:</strong> Máximo <strong>15 saltos</strong> (un destino a 16 saltos se considera inalcanzable).</li>
      <li><strong>BGP:</strong> Único protocolo de enrutamiento exterior utilizado entre Sistemas Autónomos (AS) en Internet.</li>
    </ul>`,
    questions: [
      {
        q: "¿Qué protocolo de enrutamiento dinámico se utiliza para intercambiar rutas entre distintos Sistemas Autónomos (AS) a escala global en Internet?",
        options: ["OSPF", "RIPv2", "BGP (Border Gateway Protocol)", "ARP"],
        answer: 2,
        explanation: "BGP (Border Gateway Protocol) es el protocolo estándar de enrutamiento exterior (EGP) basado en vector de rutas que interconecta los Sistemas Autónomos de Internet."
      },
      {
        q: "¿Qué algoritmo matemático utiliza el protocolo de enrutamiento de estado de enlace OSPF para calcular el árbol de rutas más cortas hacia cada destino?",
        options: ["Algoritmo de Bellman-Ford", "Algoritmo de Dijkstra", "Algoritmo RSA", "Algoritmo de Kruskal"],
        answer: 1,
        explanation: "OSPF mantiene una base de datos topológica de estado de enlace y ejecuta el algoritmo SPF de Dijkstra para hallar las rutas de menor coste."
      },
      {
        q: "¿Cuál es el número máximo de saltos válidos permitidos por el protocolo de enrutamiento RIP antes de considerar una red destino como inalcanzable?",
        options: ["8 saltos", "15 saltos", "32 saltos", "255 saltos"],
        answer: 1,
        explanation: "En RIP la métrica máxima válida es de 15 saltos; una métrica de 16 significa red inalcanzable."
      }
    ]
  },
  {
    id: "esp-23",
    block: "esp",
    num: 23,
    title: "Administración de Redes: Direccionamiento IP, Subnetting, DHCP y DNS",
    epigrafe: "Administración de redes. Direccionamiento y enrutamiento. Servicios de red: DNS, DHCP.",
    sections: [
      {
        heading: "1. Direccionamiento IPv4, Rangos Privados (RFC 1918) y Subnetting CIDR",
        content: `<p>Una dirección <strong>IPv4</strong> consta de <strong>32 bits</strong> (4 octetos en decimal separados por puntos). Con <strong>CIDR</strong> (<em>Classless Inter-Domain Routing</em>) se representa mediante prefijo <code>/n</code> (ej. <code>192.168.10.0/24</code>):</p>
        <ul>
          <li><strong>Cálculo de hosts útiles en una subred <code>/n</code>:</strong> Bits de host $h = 32 - n$. Direcciones totales = $2^h$; <strong>Hosts utilizables = $2^h - 2$</strong> (se descuentan la dirección de red con todos los bits de host a 0 y la dirección de broadcast con todos a 1).</li>
          <li><strong>Rangos Privados IPv4 (RFC 1918 — no enrutables en Internet, requieren NAT):</strong>
            <ul>
              <li><code>10.0.0.0/8</code> (10.0.0.0 – 10.255.255.255)</li>
              <li><code>172.16.0.0/12</code> (172.16.0.0 – 172.31.255.255)</li>
              <li><code>192.168.0.0/16</code> (192.168.0.0 – 192.168.255.255)</li>
            </ul>
          </li>
          <li><strong>Direcciones especiales IPv4:</strong> <code>127.0.0.0/8</code> (Loopback local), <code>169.254.0.0/16</code> (APIPA / Link-Local autoconfigurada si falla DHCP), <code>224.0.0.0/4</code> (Multicast).</li>
          <li><strong>NAT (Network Address Translation) y PAT:</strong> Traduce direcciones IP privadas internas a una o varias IPs públicas externas (PAT / NAT sobrecargado distingue conexiones mediante puertos TCP/UDP).</li>
        </ul>`
      },
      {
        heading: "2. Direccionamiento IPv6 (128 bits)",
        content: `<ul>
          <li><strong>Formato:</strong> <strong>128 bits</strong> representados en 8 grupos de 4 dígitos hexadecimales separados por dos puntos (<code>2001:0db8:85a3::8a2e:0370:7334</code>). Permite omitir ceros a la izquierda de cada bloque y comprimir una única secuencia continua de bloques de ceros con <code>::</code>.</li>
          <li><strong>Tipos de direcciones IPv6:</strong>
            <ul>
              <li><em>Unicast Global:</em> Prefijo <code>2000::/3</code> (enrutables en Internet).</li>
              <li><em>Link-Local (Enlace local):</em> Prefijo <strong><code>fe80::/10</code></strong> (obligatoria en toda interfaz IPv6, válida solo en el segmento local).</li>
              <li><em>Unique Local (ULA):</em> Prefijo <code>fc00::/7</code> (equivalente a privadas RFC 1918).</li>
              <li><em>Loopback:</em> <code>::1/128</code>.</li>
              <li><em>Multicast:</em> Prefijo <code>ff00::/8</code>. <strong>En IPv6 NO existe Broadcast</strong> (se sustituye por Multicast y Anycast).</li>
            </ul>
          </li>
          <li><strong>Autoconfiguración sin estado (SLAAC) y NDP:</strong> Sustituye a ARP mediante mensajes ICMPv6 (<em>Neighbor Discovery Protocol</em>).</li>
        </ul>`
      },
      {
        heading: "3. Servicios Esenciales de Red: DHCP y DNS",
        content: `<ul>
          <li><strong>DHCP (Dynamic Host Configuration Protocol — Puertos UDP 67 servidor / 68 cliente):</strong> Asigna dinámicamente IP, máscara, puerta de enlace y servidores DNS mediante el proceso de 4 mensajes <strong>DORA</strong>:
            <ol>
              <li><strong>D</strong>iscover (Cliente → Broadcast: busca servidores DHCP).</li>
              <li><strong>O</strong>ffer (Servidor → Cliente: ofrece una IP disponible).</li>
              <li><strong>R</strong>equest (Cliente → Broadcast: solicita formalmente la IP ofrecida).</li>
              <li><strong>A</strong>cknowledge (Servidor → Cliente: confirma concesión y tiempo de alquiler <em>lease</em>).</li>
            </ol>
          </li>
          <li><strong>DNS (Domain Name System — Puerto 53 UDP para consultas / TCP para transferencias de zona y respuestas > 512B):</strong> Sistema jerárquico y distribuido que traduce nombres de dominio a direcciones IP.
            <ul>
              <li><em>Registros principales:</em> <strong>A</strong> (nombre → IPv4), <strong>AAAA</strong> (nombre → IPv6), <strong>CNAME</strong> (alias de otro dominio), <strong>MX</strong> (servidores de correo con prioridad), <strong>NS</strong> (servidores de nombres autoritativos), <strong>PTR</strong> (resolución inversa IP → nombre) y <strong>TXT</strong> (verificación, SPF, DKIM, DMARC).</li>
              <li><em>Seguridad DNS:</em> <strong>DNSSEC</strong> (firma criptográficamente los registros para evitar suplantación/envenenamiento de caché) y <strong>DoH / DoT</strong> (DNS cifrado sobre HTTPS o TLS).</li>
            </ul>
          </li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Tabla rápida de máscaras CIDR muy preguntadas:</strong> <code>/24</code> = 254 hosts; <code>/25</code> = 126 hosts; <code>/26</code> = 62 hosts; <code>/27</code> = 30 hosts; <code>/28</code> = 14 hosts; <code>/29</code> = 6 hosts; <code>/30</code> = 2 hosts (enlaces punto a punto).</li>
      <li><strong>Ciclo DHCP:</strong> Acrónimo <strong>DORA</strong> (Discover, Offer, Request, Acknowledge) en puertos <strong>UDP 67 y 68</strong>.</li>
      <li><strong>IPv6:</strong> No tiene Broadcast; su dirección Link-Local empieza siempre por <strong><code>fe80::</code></strong>.</li>
    </ul>`,
    questions: [
      {
        q: "¿Cuántas direcciones IP utilizables para hosts dispone una subred IPv4 con máscara de red /26 (255.255.255.192)?",
        options: ["30 hosts", "62 hosts", "126 hosts", "254 hosts"],
        answer: 1,
        explanation: "Con máscara /26 quedan 32 - 26 = 6 bits para host. 2^6 - 2 = 64 - 2 = 62 direcciones de host utilizables (descontando red y broadcast)."
      },
      {
        q: "¿Qué tipo de registro DNS se utiliza para asociar un nombre de dominio directamente con una dirección IPv6 de 128 bits?",
        options: ["Registro A", "Registro AAAA", "Registro CNAME", "Registro PTR"],
        answer: 1,
        explanation: "El registro A mapea nombres a direcciones IPv4 (32 bits), mientras que el registro AAAA (cuádruple A) mapea nombres a direcciones IPv6 (128 bits)."
      },
      {
        q: "¿Cuál es la secuencia exacta de mensajes intercambiados durante la asignación inicial de una dirección IP mediante el protocolo DHCP?",
        options: ["SYN, SYN-ACK, ACK", "Discover, Offer, Request, Acknowledge (DORA)", "Request, Response, Confirm, Release", "Hello, Init, Exchange, Full"],
        answer: 1,
        explanation: "El cliente y el servidor DHCP siguen los 4 pasos DORA: DHCPDISCOVER, DHCPOFFER, DHCPREQUEST y DHCPACK."
      }
    ]
  },
  {
    id: "esp-24",
    block: "esp",
    num: 24,
    title: "Seguridad en Redes: Cortafuegos, IDS/IPS, VPN y Segmentación",
    epigrafe: "Seguridad en redes. Cortafuegos, sistemas de detección de intrusos y redes privadas virtuales (VPN).",
    sections: [
      {
        heading: "1. Arquitectura Perimetral, DMZ y Cortafuegos (Firewalls)",
        content: `<ul>
          <li><strong>Zona Desmilitarizada (DMZ):</strong> Subred aislada ubicada entre la red externa no confiable (Internet) y la red interna corporativa (LAN) donde se alojan los servidores que deben ser accesibles desde el exterior (web pública, correo, proxy inverso), de modo que si uno es comprometido no dé acceso directo a la red interna.</li>
          <li><strong>Evolución de los Cortafuegos (Firewalls):</strong>
            <ul>
              <li><em>Filtrado de paquetes sin estado (Stateless):</em> Inspecciona cada paquete individualmente según IP origen/destino, puerto y protocolo (ACL en routers).</li>
              <li><em>Inspección con estado (Stateful Packet Inspection - SPI):</em> Mantiene una tabla de estado de las conexiones activas, permitiendo automáticamente el tráfico de respuesta legítimo.</li>
              <li><em>Proxy / Cortafuegos de capa de aplicación:</em> Actúa como intermediario inspeccionando el protocolo de nivel 7 (HTTP, SMTP).</li>
              <li><em>NGFW (Next-Generation Firewall):</em> Integra firewall stateful + inspección profunda de paquetes (DPI) + IPS integrado + identificación de aplicaciones y usuarios.</li>
            </ul>
          </li>
          <li><strong>WAF (Web Application Firewall):</strong> Cortafuegos especializado en capa HTTP/HTTPS situado delante de aplicaciones web para bloquear ataques OWASP (Inyección SQL, XSS, bots).</li>
        </ul>`
      },
      {
        heading: "2. Sistemas de Detección y Prevención de Intrusos (IDS / IPS) y SIEM",
        content: `<ul>
          <li><strong>IDS (Intrusion Detection System):</strong> Monitoriza el tráfico en modo pasivo (<em>out-of-band</em>, mediante puerto SPAN/TAP) y genera <strong>alertas</strong> ante actividades sospechosas, pero <strong>no bloquea</strong> el tráfico por sí mismo.</li>
          <li><strong>IPS (Intrusion Prevention System):</strong> Se sitúa en línea (<em>in-line</em>) en el camino del tráfico y puede <strong>bloquear, descartar o reiniciar conexiones</strong> maliciosas en tiempo real.</li>
          <li><strong>Métodos de detección:</strong> Basado en <em>firmas</em> (patrones de ataques conocidos; muy preciso pero no detecta <em>Zero-Day</em>) y basado en <em>anomalías / comportamiento</em> (detecta desviaciones respecto a una línea base normal mediante heurística/IA). Según ubicación: <strong>NIDS/NIPS</strong> (de red) y <strong>HIDS/HIPS</strong> (instalado en el host).</li>
          <li><strong>SIEM (Security Information and Event Management) y SOC:</strong> Plataforma centralizada que correlaciona eventos y logs de firewalls, servidores, EDR y red en tiempo real para detectar incidentes complejos (gestionada por el Centro de Operaciones de Seguridad - SOC).</li>
        </ul>`
      },
      {
        heading: "3. Redes Privadas Virtuales (VPN): IPsec, TLS/SSL y WireGuard",
        content: `<p>Una <strong>VPN</strong> crea un túnel cifrado y autenticado sobre una red pública insegura (Internet) para interconectar sedes (<em>Site-to-Site</em>) o usuarios remotos (<em>Remote Access</em>):</p>
        <table class="data-table">
          <thead><tr><th>Tecnología VPN</th><th>Capa OSI y Características Técnicas</th></tr></thead>
          <tbody>
            <tr><td><strong>IPsec</strong> (Internet Protocol Security)</td><td>Opera en <strong>Capa 3 (Red)</strong>. Utiliza <strong>IKEv2</strong> (UDP 500/4500) para negociar claves y asociaciones de seguridad (SA), junto con dos protocolos: <strong>AH</strong> (<em>Authentication Header</em>: integridad y autenticación, sin cifrado) y <strong>ESP</strong> (<em>Encapsulating Security Payload</em>: <strong>cifrado</strong> + autenticación + integridad). Modos: <em>Transporte</em> (cifra solo carga útil) y <em>Túnel</em> (cifra todo el paquete IP original añadiendo nueva cabecera IP).</td></tr>
            <tr><td><strong>SSL / TLS VPN</strong> (OpenVPN, portals HTTPS)</td><td>Opera en <strong>Capas 4-7</strong> sobre puertos estándar (TCP/UDP 443), atravesando fácilmente cortafuegos y NAT sin bloqueos. Ideal para acceso remoto de empleados.</td></tr>
            <tr><td><strong>WireGuard</strong></td><td>Protocolo moderno integrado en el kernel Linux que funciona sobre <strong>UDP</strong> con criptografía moderna de última generación (ChaCha20, Curve25519), altísimo rendimiento y baja latencia.</td></tr>
          </tbody>
        </table>`
      }
    ],
    examTips: `<ul>
      <li><strong>IDS vs IPS:</strong> El <strong>IDS</strong> es pasivo (solo alerta); el <strong>IPS</strong> va en línea (<em>in-line</em>) y bloquea activamente el ataque.</li>
      <li><strong>IPsec AH vs ESP:</strong> <strong>AH</strong> autentica pero NO cifra; <strong>ESP</strong> proporciona tanto confidencialidad (cifrado) como autenticación.</li>
      <li><strong>Modo Túnel IPsec:</strong> Es el utilizado en conexiones VPN Site-to-Site entre cortafuegos/routers porque cifra la cabecera IP interna original completa.</li>
    </ul>`,
    questions: [
      {
        q: "¿Cuál es la diferencia operativa principal entre un IDS (Sistema de Detección de Intrusos) y un IPS (Sistema de Prevención de Intrusos)?",
        options: ["El IDS solo analiza tráfico Wi-Fi y el IPS solo tráfico cableado", "El IDS monitoriza de forma pasiva y emite alertas, mientras que el IPS se ubica en línea (in-line) y puede bloquear el tráfico malicioso en tiempo real", "El IPS solo detecta virus en archivos locales y el IDS analiza correos", "No existe diferencia funcional"],
        answer: 1,
        explanation: "Un IDS actúa como sensor pasivo de alerta, mientras que un IPS está interpuesto en el flujo de red con capacidad de descartar paquetes o cortar sesiones."
      },
      {
        q: "En la suite de protocolos VPN IPsec, ¿qué protocolo proporciona confidencialidad mediante cifrado además de autenticación e integridad?",
        options: ["AH (Authentication Header)", "ESP (Encapsulating Security Payload)", "ICMP", "ARP"],
        answer: 1,
        explanation: "AH garantiza únicamente integridad y autenticación del origen, mientras que ESP (Encapsulating Security Payload) añade el cifrado de los datos."
      },
      {
        q: "¿Cuál es la finalidad de implementar una Zona Desmilitarizada (DMZ) en la arquitectura de seguridad perimetral de una organización?",
        options: ["Aislar los servidores accesibles desde Internet (web, correo) de la red interna corporativa para limitar el impacto en caso de compromiso", "Eliminar la necesidad de utilizar cortafuegos", "Acelerar la velocidad de transferencia de los discos duros", "Almacenar exclusivamente las copias de seguridad sin cifrar"],
        answer: 0,
        explanation: "La DMZ actúa como zona intermedia controlada entre Internet y la intranet corporativa para alojar servicios públicos sin exponer directamente los recursos internos."
      }
    ]
  },
  {
    id: "esp-25",
    block: "esp",
    num: 25,
    title: "Arquitecturas de Comunicaciones: Modelo OSI y Familia TCP/IP",
    epigrafe: "Arquitecturas de comunicaciones. Modelo OSI y arquitectura TCP/IP. Protocolos.",
    sections: [
      {
        heading: "1. Correspondencia entre el Modelo OSI (7 capas) y TCP/IP (4 capas)",
        content: `<table class="data-table">
          <thead><tr><th>Capa OSI</th><th>Unidad (PDU)</th><th>Capa TCP/IP</th><th>Protocolos y Funciones Principales</th></tr></thead>
          <tbody>
            <tr><td><strong>7. Aplicación</strong></td><td>Datos</td><td rowspan="3"><strong>4. Aplicación</strong></td><td>HTTP/HTTPS, SMTP, POP3, IMAP, FTP, SFTP, SSH, DNS, DHCP, SNMP, LDAP.</td></tr>
            <tr><td><strong>6. Presentación</strong></td><td>Datos</td><td>Codificación, formato, compresión y cifrado de datos (TLS/SSL, JPEG, ASCII/UTF-8).</td></tr>
            <tr><td><strong>5. Sesión</strong></td><td>Datos</td><td>Establecimiento, mantenimiento, sincronización y cierre de sesiones entre aplicaciones (NetBIOS, RPC).</td></tr>
            <tr><td><strong>4. Transporte</strong></td><td><strong>Segmento</strong> (TCP) / <strong>Datagrama</strong> (UDP)</td><td><strong>3. Transporte</strong></td><td>Comunicación extremo a extremo (puertos 0-65535), control de flujo y errores: <strong>TCP</strong> y <strong>UDP</strong> (y QUIC).</td></tr>
            <tr><td><strong>3. Red</strong></td><td><strong>Paquete</strong></td><td><strong>2. Internet</strong></td><td>Direccionamiento lógico global y enrutamiento: <strong>IPv4, IPv6, ICMP, IPSec, IGMP, OSPF, BGP</strong>.</td></tr>
            <tr><td><strong>2. Enlace de Datos</strong></td><td><strong>Trama (Frame)</strong></td><td rowspan="2"><strong>1. Acceso a Red</strong></td><td>Direccionamiento físico MAC, control de acceso al medio y detección de errores: <strong>Ethernet (802.3), Wi-Fi (802.11), ARP, PPP, VLAN (802.1Q)</strong>.</td></tr>
            <tr><td><strong>1. Física</strong></td><td><strong>Bits</strong></td><td>Transmisión binaria por el medio físico (señales eléctricas, ópticas o radiofrecuencia; cables, hubs).</td></tr>
          </tbody>
        </table>`
      },
      {
        heading: "2. Protocolos de Transporte: TCP vs. UDP",
        content: `<ul>
          <li><strong>TCP (Transmission Control Protocol):</strong> Orientado a conexión, fiable, entrega ordenada y sin duplicados, control de flujo (<em>ventana deslizante</em>) y control de congestión. Establece conexión mediante saludo en tres vías (<strong>Three-Way Handshake: SYN → SYN-ACK → ACK</strong>) y cierra con <strong>FIN / ACK</strong>.</li>
          <li><strong>UDP (User Datagram Protocol):</strong> Sin conexión, no fiable (<em>best-effort</em>), cabecera mínima de <strong>8 bytes</strong> (frente a los 20 bytes mínimos de TCP), sin retransmisiones ni control de congestión. Ideal para tráfico en tiempo real sensible a la latencia: VoIP, streaming, videojuegos online, DNS, DHCP, SNMP.</li>
          <li><strong>Rangos de puertos (16 bits: 0 a 65535):</strong> Puertos bien conocidos (<em>Well-Known</em>: <strong>0 a 1023</strong>), Puertos registrados (<strong>1024 a 49151</strong>) y Puertos dinámicos/efímeros (<strong>49152 a 65535</strong>).</li>
        </ul>`
      },
      {
        heading: "3. Protocolos Auxiliares Clave: ARP e ICMP",
        content: `<ul>
          <li><strong>ARP (Address Resolution Protocol):</strong> Resuelve una dirección <strong>IPv4 conocida en su dirección física MAC</strong> correspondiente dentro de la misma LAN (envía una petición ARP en broadcast y recibe respuesta unicast).</li>
          <li><strong>ICMP (Internet Control Message Protocol):</strong> Protocolo de control y diagnóstico de capa de red (encapsulado directamente sobre IP). Utilizado por herramientas esenciales como <strong><code>ping</code></strong> (<em>Echo Request</em> tipo 8 / <em>Echo Reply</em> tipo 0) y <strong><code>traceroute / tracert</code></strong> (incrementando el campo <strong>TTL - Time To Live</strong> para recibir mensajes <em>Time Exceeded</em> de cada router intermedio).</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>PDUs por capa OSI:</strong> Capa 1 = Bits; Capa 2 = Tramas; Capa 3 = Paquetes; Capa 4 = Segmentos (TCP) / Datagramas (UDP).</li>
      <li><strong>ARP:</strong> Traduce <strong>IP → MAC</strong> en IPv4 (en IPv6 esta función la realiza ICMPv6 NDP).</li>
      <li><strong>Three-Way Handshake TCP:</strong> <code>SYN</code> → <code>SYN-ACK</code> → <code>ACK</code>.</li>
    </ul>`,
    questions: [
      {
        q: "¿Cómo se denomina la Unidad de Datos de Protocolo (PDU) en la Capa 3 (Red) y en la Capa 2 (Enlace de Datos) del modelo OSI respectivamente?",
        options: ["Segmento y Paquete", "Paquete y Trama", "Trama y Bit", "Datagrama y Segmento"],
        answer: 1,
        explanation: "En el modelo OSI, la Capa 4 maneja Segmentos, la Capa 3 maneja Paquetes, la Capa 2 maneja Tramas y la Capa 1 transmite Bits."
      },
      {
        q: "¿Qué protocolo se encarga en redes IPv4 de averiguar la dirección física MAC asociada a una dirección IP conocida dentro de la misma red local?",
        options: ["DNS", "ARP (Address Resolution Protocol)", "DHCP", "ICMP"],
        answer: 1,
        explanation: "ARP resuelve direcciones de red (IPv4) en direcciones de enlace (MAC) mediante difusión en la red local."
      },
      {
        q: "¿Cuál de las siguientes características corresponde al protocolo UDP frente a TCP?",
        options: ["Establece una conexión previa mediante saludo en tres vías (SYN, SYN-ACK, ACK)", "Garantiza la entrega ordenada y retransmite paquetes perdidos", "Es un protocolo sin conexión con una cabecera fija de 8 bytes y baja latencia", "Implementa control de flujo mediante ventana deslizante"],
        answer: 2,
        explanation: "UDP es un protocolo sin conexión (no fiable) con cabecera ligera de 8 bytes, ideal para aplicaciones en tiempo real como DNS, VoIP o streaming."
      }
    ]
  },
  {
    id: "esp-26",
    block: "esp",
    num: 26,
    title: "Servicios y Protocolos de Internet: HTTP/HTTPS, Correo Electrónico y Transferencia",
    epigrafe: "Internet. Arquitectura y servicios. Protocolos: HTTP, HTTPS, FTP, correo electrónico.",
    sections: [
      {
        heading: "1. Web: HTTP/1.1, HTTP/2, HTTP/3 y HTTPS (TLS)",
        content: `<ul>
          <li><strong>Evolución de HTTP (Puerto TCP 80):</strong>
            <ul>
              <li><em>HTTP/1.1:</em> Protocolo textual sin estado con conexiones persistentes (<em>Keep-Alive</em>), pero sufre bloqueo de cabecera de línea (<em>Head-of-Line Blocking</em>).</li>
              <li><em>HTTP/2:</em> Protocolo binario con <strong>multiplexación de múltiples flujos (streams)</strong> sobre una única conexión TCP, compresión de cabeceras (HPACK) y Server Push.</li>
              <li><em>HTTP/3:</em> Sustituye TCP por el protocolo <strong>QUIC sobre UDP (puerto 443)</strong>, eliminando el bloqueo de línea a nivel de transporte y reduciendo la latencia de establecimiento de conexión (0-RTT / 1-RTT).</li>
            </ul>
          </li>
          <li><strong>Códigos de Estado HTTP más preguntados:</strong>
            <ul>
              <li><strong>2xx (Éxito):</strong> <code>200 OK</code>, <code>201 Created</code>, <code>204 No Content</code>.</li>
              <li><strong>3xx (Redirección):</strong> <code>301 Moved Permanently</code>, <code>302 Found</code>, <code>304 Not Modified</code> (caché).</li>
              <li><strong>4xx (Error del cliente):</strong> <code>400 Bad Request</code>, <code>401 Unauthorized</code> (falta autenticación), <code>403 Forbidden</code> (autenticado pero sin permisos), <code>404 Not Found</code>, <code>405 Method Not Allowed</code>, <code>429 Too Many Requests</code>.</li>
              <li><strong>5xx (Error del servidor):</strong> <code>500 Internal Server Error</code>, <code>502 Bad Gateway</code>, <code>503 Service Unavailable</code>, <code>504 Gateway Timeout</code>.</li>
            </ul>
          </li>
          <li><strong>HTTPS (Puerto 443):</strong> HTTP sobre <strong>TLS 1.2 / TLS 1.3</strong> (sucesor de SSL). Proporciona confidencialidad, integridad y autenticación del servidor mediante certificado digital X.509.</li>
        </ul>`
      },
      {
        heading: "2. Correo Electrónico: SMTP, POP3, IMAP y Seguridad Anti-Spoofing",
        content: `<table class="data-table">
          <thead><tr><th>Protocolo</th><th>Puertos Estándar</th><th>Función</th></tr></thead>
          <tbody>
            <tr><td><strong>SMTP</strong> (Simple Mail Transfer Protocol)</td><td><strong>25</strong> (entre servidores), <strong>587</strong> (Submission seguro con STARTTLS), 465 (SMTPS)</td><td>Envío y transferencia de correo saliente entre clientes (MUA) y servidores de correo (MTA).</td></tr>
            <tr><td><strong>POP3</strong> (Post Office Protocol v3)</td><td><strong>110</strong> (texto plano), <strong>995</strong> (POP3S sobre TLS)</td><td>Descarga los mensajes del buzón del servidor al dispositivo local y, por defecto, los borra del servidor (pensado para un solo dispositivo).</td></tr>
            <tr><td><strong>IMAP</strong> (Internet Message Access Protocol)</td><td><strong>143</strong> (texto plano), <strong>993</strong> (IMAPS sobre TLS)</td><td>Mantiene y sincroniza los correos y carpetas directamente en el servidor, permitiendo acceso simultáneo desde múltiples dispositivos (PC, móvil, webmail).</td></tr>
          </tbody>
        </table>
        <p><strong>Autenticación y seguridad del correo electrónico:</strong> <strong>SPF</strong> (define en DNS qué servidores IP están autorizados a enviar correo en nombre del dominio), <strong>DKIM</strong> (añade una firma criptográfica en la cabecera del mensaje verificable con clave pública en DNS) y <strong>DMARC</strong> (política que indica qué hacer si fallan SPF/DKIM y envía informes).</p>`
      },
      {
        heading: "3. Transferencia de Archivos y Acceso Remoto Seguro",
        content: `<ul>
          <li><strong>FTP (File Transfer Protocol):</strong> Utiliza <strong>dos conexiones TCP</strong>: puerto <strong>21</strong> para control/comandos y puerto <strong>20</strong> para datos (en modo activo). Transmite credenciales y datos en texto claro (inseguro).</li>
          <li><strong>FTPS vs. SFTP:</strong> <strong>FTPS</strong> es FTP tradicional cifrado con capas TLS/SSL. <strong>SFTP</strong> (<em>SSH File Transfer Protocol</em>) es un subsistema seguro dentro de <strong>SSH</strong> que utiliza un único puerto (<strong>TCP 22</strong>), mucho más amigable con cortafuegos y NAT.</li>
          <li><strong>SSH (Secure Shell — Puerto TCP 22):</strong> Protocolo de acceso remoto cifrado y ejecución de comandos que sustituye al inseguro <strong>Telnet (TCP 23)</strong>.</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Tabla imprescindible de puertos seguros:</strong> HTTPS = 443; SSH / SFTP = 22; SMTPS = 465 / Submission = 587; IMAPS = 993; POP3S = 995; LDAPS = 636; DNS = 53.</li>
      <li><strong>HTTP 401 vs 403:</strong> <code>401 Unauthorized</code> = no estás autenticado (falta login/token); <code>403 Forbidden</code> = sí estás autenticado pero no tienes autorización/permisos para ese recurso.</li>
      <li><strong>HTTP/3:</strong> Funciona sobre <strong>QUIC (UDP)</strong>, no sobre TCP.</li>
    </ul>`,
    questions: [
      {
        q: "¿Sobre qué protocolo de transporte opera HTTP/3 para eliminar el bloqueo de cabecera de línea (Head-of-Line Blocking) de TCP?",
        options: ["SCTP", "QUIC sobre UDP", "FTP", "ICMP"],
        answer: 1,
        explanation: "HTTP/3 utiliza QUIC, un protocolo de transporte multiplexado y cifrado por defecto que corre sobre UDP en el puerto 443."
      },
      {
        q: "En el correo electrónico, ¿qué protocolo de recepción permite mantener los mensajes y carpetas sincronizados directamente en el servidor para acceder desde varios dispositivos simultáneamente?",
        options: ["SMTP (puerto 25)", "POP3 (puerto 110)", "IMAP (puerto 143 / 993)", "SNMP (puerto 161)"],
        answer: 2,
        explanation: "IMAP gestiona los buzones directamente en el servidor permitiendo sincronización multidispositivo, a diferencia de POP3 que descarga localmente los mensajes."
      },
      {
        q: "¿Qué código de estado HTTP indica que el cliente sí se ha autenticado correctamente, pero carece de permisos suficientes para acceder al recurso solicitado?",
        options: ["400 Bad Request", "401 Unauthorized", "403 Forbidden", "404 Not Found"],
        answer: 2,
        explanation: "El código 403 Forbidden deniega el acceso por falta de privilegios incluso con credenciales válidas, mientras que 401 indica falta o invalidez de autenticación."
      }
    ]
  },
  {
    id: "esp-27",
    block: "esp",
    num: 27,
    title: "Seguridad en Sistemas de Información: Amenazas, ENS (RD 311/2022) y Delitos Informáticos",
    epigrafe: "Seguridad en los sistemas de información. Amenazas y vulnerabilidades. El Esquema Nacional de Seguridad (ENS). Delitos informáticos.",
    sections: [
      {
        heading: "1. Amenazas, Malware e Ingeniería Social",
        content: `<ul>
          <li><strong>Tipos de Malware:</strong>
            <ul>
              <li><em>Virus:</em> Código malicioso que infecta archivos ejecutables y requiere intervención humana para propagarse.</li>
              <li><em>Gusano (Worm):</em> Se autorreplica y propaga autónomamente por la red explotando vulnerabilidades sin intervención del usuario.</li>
              <li><em>Troyano (Trojan):</em> Se camufla bajo la apariencia de software legítimo para abrir puertas traseras (<em>Backdoors</em>) o robar información.</li>
              <li><em>Ransomware:</em> Cifra los archivos y sistemas de la organización exigiendo un rescate económico (habitualmente con doble extorsión: cifrado + amenaza de filtración de datos).</li>
              <li><em>Rootkit:</em> Conjunto de herramientas que se ocultan a nivel de sistema operativo o kernel para mantener acceso privilegiado persistente sin ser detectadas.</li>
              <li><em>Spyware / Keylogger:</em> Espía la actividad del usuario o registra pulsaciones de teclado.</li>
            </ul>
          </li>
          <li><strong>Ingeniería Social y Ataques Frecuentes:</strong>
            <ul>
              <li><em>Phishing / Spear Phishing / Whaling:</em> Suplantación de identidad por correo electrónico (masivo, dirigido a un objetivo concreto o dirigido a altos cargos). Variantes: <em>Smishing</em> (SMS) y <em>Vishing</em> (llamada de voz).</li>
              <li><em>DoS y DDoS:</em> Denegación de Servicio (y distribuida mediante redes de equipos comprometidos o <em>Botnets</em>) para agotar ancho de banda, CPU o conexiones.</li>
              <li><em>Man-in-the-Middle (MitM):</em> Interceptación y posible alteración de las comunicaciones entre dos partes (ej. ARP Spoofing, DNS Spoofing).</li>
              <li><em>Zero-Day (Día Cero):</em> Vulnerabilidad recién descubierta para la que aún no existe parche oficial del fabricante.</li>
            </ul>
          </li>
        </ul>`
      },
      {
        heading: "2. El Esquema Nacional de Seguridad (ENS — Real Decreto 311/2022)",
        content: `<p>Regulado por el <strong>Real Decreto 311/2022, de 3 de mayo</strong>, establece la política de seguridad en la utilización de medios electrónicos en el ámbito del Sector Público:</p>
        <ul>
          <li><strong>Principios Básicos del ENS (Art. 5):</strong>
            <ol>
              <li>Seguridad como proceso integral.</li>
              <li>Gestión de la seguridad basada en los riesgos.</li>
              <li>Prevención, detección, respuesta y conservación.</li>
              <li>Existencia de líneas de defensa (defensa en profundidad).</li>
              <li>Vigilancia continua.</li>
              <li>Reevaluación periódica.</li>
              <li>Diferenciación de responsabilidades (Responsable de la Información, del Servicio, de la Seguridad y del Sistema).</li>
            </ol>
          </li>
          <li><strong>Categorización de los Sistemas (Art. 40 y Anexo I):</strong> Los sistemas de información se clasifican en tres categorías —<strong>BÁSICA, MEDIA o ALTA</strong>— en función de la valoración del impacto (Bajo, Medio o Alto) que tendría un incidente sobre las <strong>5 dimensiones de seguridad</strong>: <strong>Disponibilidad, Autenticidad, Integridad, Confidencialidad y Trazabilidad</strong>. Basta con que <strong>una sola dimensión</strong> tenga valoración ALTA para que la categoría del sistema sea ALTA.</li>
          <li><strong>Medidas de Seguridad (Anexo II — 73 medidas agrupadas en 3 marcos):</strong>
            <ul>
              <li><em>Marco Organizativo (org):</em> Política de seguridad, normativa, procedimientos, autorización y control.</li>
              <li><em>Marco Operacional (op):</em> Planificación, control de acceso, explotación, recursos externos, servicios en la nube, continuidad, monitorización.</li>
              <li><em>Medidas de Protección (mp):</em> Protección de instalaciones, gestión de personal, protección de equipos, comunicaciones, soportes, aplicaciones, información y servicios.</li>
            </ul>
          </li>
          <li><strong>Auditoría y Certificación:</strong> Los sistemas de categoría <strong>MEDIA o ALTA</strong> deben someterse a una <strong>auditoría ordinaria cada 2 años</strong> y exhibir la Certificación de Conformidad con el ENS (los de categoría BÁSICA realizan una autoevaluación).</li>
          <li><strong>CCN-CERT:</strong> Capacidad de Respuesta a Incidentes de Seguridad de la Información del Centro Criptológico Nacional, organismo encargado de coordinar la respuesta ante ciberincidentes en las Administraciones Públicas (y red nacional de SOCs).</li>
        </ul>`
      },
      {
        heading: "3. Delitos Informáticos en el Código Penal Español (LO 10/1995)",
        content: `<ul>
          <li><strong>Descubrimiento y revelación de secretos (Arts. 197 a 197 quinquies):</strong> Interceptación de comunicaciones, apoderamiento de datos/correos electrónicos y <strong>acceso ilícito a sistemas de información (intrusismo informático / hacking, art. 197 bis)</strong> vulnerando medidas de seguridad sin autorización.</li>
          <li><strong>Daños informáticos (Arts. 264 a 264 quater):</strong> Borrado, daño, deterioro, alteración, supresión o inaccesibilidad grave de datos o programas informáticos ajenos (incluye propagación de malware/ransomware) y obstaculización o interrupción grave del funcionamiento de un sistema (ataques DDoS, art. 264 bis).</li>
          <li><strong>Estafas informáticas (Art. 249):</strong> Manipulación informática o artificio semejante para conseguir una transferencia no consentida de activos patrimoniales en perjuicio de tercero (ej. phishing bancario).</li>
          <li><strong>Falsedades documentales y propiedad intelectual (Arts. 270 y 390 ss.):</strong> Plagio/distribución ilícita de software y falsificación de certificados o documentos electrónicos.</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Norma vigente del ENS:</strong> <strong>Real Decreto 311/2022</strong> (derogó al antiguo RD 3/2010).</li>
      <li><strong>Regla de categorización en el ENS:</strong> Si un sistema tiene valoración BAJA en 4 dimensiones y ALTA en 1 sola dimensión, su categoría global es <strong>ALTA</strong> (se toma siempre la valoración más alta de las 5 dimensiones).</li>
      <li><strong>Periodicidad de auditoría del ENS:</strong> Cada <strong>2 años</strong> para sistemas de categoría <strong>MEDIA o ALTA</strong>.</li>
    </ul>`,
    questions: [
      {
        q: "Según el Esquema Nacional de Seguridad (Real Decreto 311/2022), si un sistema de información tiene valoración BAJA en cuatro dimensiones de seguridad pero valoración ALTA en Confidencialidad, ¿qué categoría le corresponde al sistema?",
        options: ["Categoría BÁSICA", "Categoría MEDIA", "Categoría ALTA", "Categoría ESPECIAL"],
        answer: 2,
        explanation: "Conforme al Anexo I del RD 311/2022, un sistema será de categoría ALTA si alguna de sus dimensiones de seguridad alcanza el nivel de impacto ALTO."
      },
      {
        q: "¿Con qué periodicidad mínima deben someterse a una auditoría ordinaria de seguridad los sistemas de información del sector público clasificados en categoría MEDIA o ALTA según el ENS?",
        options: ["Anualmente (cada 12 meses)", "Cada 2 años", "Cada 3 años", "Cada 5 años"],
        answer: 1,
        explanation: "El artículo 31 del Real Decreto 311/2022 establece que los sistemas de categoría MEDIA o ALTA serán objeto de una auditoría regular ordinaria al menos cada dos años."
      },
      {
        q: "¿Cuál es el organismo adscrito al Centro Criptológico Nacional encargado de la gestión y coordinación de respuesta ante ciberincidentes en las Administraciones Públicas españolas?",
        options: ["INCIBE-CERT", "CCN-CERT", "AEPD", "CNMC"],
        answer: 1,
        explanation: "El CCN-CERT es el Equipo de Respuesta ante Emergencias Informáticas del Centro Criptológico Nacional, competente en el sector público español (mientras que INCIBE-CERT atiende a ciudadanos y empresas privadas)."
      }
    ]
  }
];
