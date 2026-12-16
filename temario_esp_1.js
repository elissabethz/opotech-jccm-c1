window.TEMARIO_ESP_1 = [
  {
    id: "esp-1",
    block: "esp",
    num: 1,
    title: "Arquitectura de los Ordenadores: Unidades Funcionales y Representación de Datos",
    epigrafe: "Arquitectura de los ordenadores. Elementos básicos: unidades funcionales y sus interconexiones. Representación de la información en los ordenadores.",
    sections: [
      {
        heading: "1. Arquitectura Von Neumann vs. Arquitectura Harvard",
        content: `<p>El modelo clásico de <strong>Von Neumann (1945)</strong> estructura el ordenador en 5 unidades funcionales básicas conectadas mediante buses, compartiendo una <strong>única memoria principal para datos e instrucciones</strong> (lo que origina el denominado <em>cuello de botella de Von Neumann</em>):</p>
        <ul>
          <li><strong>Unidad de Control (UC):</strong> Gobierna el funcionamiento del procesador generando las señales de control. Contiene el <strong>Contador de Programa (PC)</strong> (dirección de la siguiente instrucción) y el <strong>Registro de Instrucción (IR)</strong> (instrucción en curso). Ciclo de instrucción: <em>Fetch</em> (búsqueda) → <em>Decode</em> (decodificación) → <em>Execute</em> (ejecución) → <em>Write-back</em>.</li>
          <li><strong>Unidad Aritmético-Lógica (ALU):</strong> Ejecuta operaciones aritméticas (suma, resta, desplazamientos) y lógicas (AND, OR, NOT, XOR) operando con registros internos (Acumulador) y actualizando los <strong>flags de estado</strong> (Zero, Carry, Overflow, Sign).</li>
          <li><strong>Memoria Principal (RAM):</strong> Almacena programas y datos en ejecución. Se accede mediante dos registros de interfaz: <strong>MAR</strong> (<em>Memory Address Register</em>, dirección) y <strong>MBR/MDR</strong> (<em>Memory Buffer/Data Register</em>, dato leído o a escribir).</li>
          <li><strong>Unidad de Entrada/Salida (E/S):</strong> Comunica la CPU y la memoria con los periféricos a través de controladores e interfaces.</li>
          <li><strong>Buses del sistema:</strong> Bus de datos (bidireccional), bus de direcciones (unidireccional desde la CPU) y bus de control.</li>
        </ul>
        <p>Por el contrario, la <strong>Arquitectura Harvard</strong> separa físicamente las memorias y buses de instrucciones y de datos, permitiendo leer una instrucción y acceder a un dato simultáneamente (muy usada en microcontroladores y cachés L1 modernas).</p>`
      },
      {
        heading: "2. Taxonomía de Flynn y Arquitecturas RISC vs. CISC",
        content: `<table class="data-table">
          <thead><tr><th>Categoría / Modelo</th><th>Características Técnicas Clave</th></tr></thead>
          <tbody>
            <tr><td><strong>SISD</strong> (Single Instruction, Single Data)</td><td>Procesador secuencial clásico mononúcleo (Von Neumann puro).</td></tr>
            <tr><td><strong>SIMD</strong> (Single Instruction, Multiple Data)</td><td>Una misma instrucción opera simultáneamente sobre múltiples datos (procesadores vectoriales, GPUs, extensiones AVX/SSE).</td></tr>
            <tr><td><strong>MISD</strong> (Multiple Instruction, Single Data)</td><td>Múltiples instrucciones sobre un mismo flujo de datos (uso teórico o sistemas tolerantes a fallos muy específicos).</td></tr>
            <tr><td><strong>MIMD</strong> (Multiple Instruction, Multiple Data)</td><td>Múltiples procesadores ejecutando instrucciones distintas sobre datos distintos (sistemas multiprocesador SMP, multinúcleo y clústeres).</td></tr>
            <tr><td><strong>CISC vs. RISC</strong></td><td><strong>CISC</strong> (x86): juego de instrucciones complejo y longitud variable, modos de direccionamiento complejos, microprogramación. <strong>RISC</strong> (ARM, RISC-V): instrucciones simples de longitud fija, ejecución en 1 ciclo mediante segmentación (<em>pipelining</em>), arquitectura <em>Load/Store</em> (solo LOAD y STORE acceden a memoria) y gran número de registros.</td></tr>
          </tbody>
        </table>`
      },
      {
        heading: "3. Representación de la Información en los Ordenadores",
        content: `<ul>
          <li><strong>Sistemas de numeración:</strong> Binario (base 2), Octal (base 8, grupos de 3 bits), Decimal (base 10) y Hexadecimal (base 16, grupos de 4 bits = 1 <em>nibble</em>).</li>
          <li><strong>Representación de enteros con signo (n bits):</strong>
            <ul>
              <li><em>Signo-Magnitud:</em> El bit más significativo (MSB) indica el signo (0 positivo, 1 negativo). Rango: $[-(2^{n-1}-1), +(2^{n-1}-1)]$. Tiene <strong>dos representaciones para el cero</strong> (+0 y -0).</li>
              <li><em>Complemento a 1 (C1):</em> Se invierten todos los bits del número positivo. Rango: $[-(2^{n-1}-1), +(2^{n-1}-1)]$. También tiene <strong>dos ceros</strong>.</li>
              <li><em>Complemento a 2 (C2):</em> Se invierten los bits y se suma 1 (C1 + 1). Rango asimétrico: $[-2^{n-1}, +(2^{n-1}-1)]$. <strong>Un único cero</strong> y simplifica la resta a una suma binaria.</li>
              <li><em>Exceso a M (sesgado):</em> Se suma un sesgo $M = 2^{n-1}$ (o $2^{n-1}-1$). Muy empleado en el exponente de coma flotante.</li>
            </ul>
          </li>
          <li><strong>Coma Flotante IEEE 754:</strong>
            <ul>
              <li><em>Precisión simple (32 bits):</em> 1 bit de signo + <strong>8 bits de exponente</strong> (sesgo 127) + <strong>23 bits de mantisa</strong>.</li>
              <li><em>Precisión doble (64 bits):</em> 1 bit de signo + <strong>11 bits de exponente</strong> (sesgo 1023) + <strong>52 bits de mantisa</strong>.</li>
            </ul>
          </li>
          <li><strong>Códigos alfanuméricos y detección/corrección de errores:</strong> ASCII (7 bits, 128 caracteres), ISO-8859-1 (8 bits), Unicode (UTF-8 longitud variable 1-4 bytes; UTF-16). Bit de paridad (detecta 1 error), <strong>Código Hamming</strong> (detecta 2 errores y corrige 1), CRC (comprobación de redundancia cíclica mediante división polinómica).</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Rango en Complemento a 2 con 8 bits:</strong> De <strong>-128 a +127</strong> (un número negativo más que positivos, y un solo cero).</li>
      <li><strong>IEEE 754 32 bits:</strong> 1 signo + 8 exponente + 23 mantisa.</li>
      <li><strong>Direcciones de memoria:</strong> Si un bus de direcciones tiene $n$ líneas, puede direccionar hasta $2^n$ posiciones de memoria (ej. 32 bits → $2^{32} = 4\\text{ GiB}$).</li>
    </ul>`,
    questions: [
      {
        q: "¿Cuál es el rango de representación de números enteros con signo en Complemento a 2 utilizando 8 bits?",
        options: ["De -127 a +127", "De -128 a +127", "De -128 a +128", "De 0 a 255"],
        answer: 1,
        explanation: "En Complemento a 2 con n bits el rango es [-2^(n-1), 2^(n-1)-1]. Para n=8 bits va desde -128 hasta +127, existiendo una única representación para el cero."
      },
      {
        q: "Según el estándar IEEE 754 de coma flotante en precisión simple (32 bits), ¿cómo se distribuyen sus campos?",
        options: ["1 bit signo, 7 bits exponente, 24 bits mantisa", "1 bit signo, 8 bits exponente, 23 bits mantisa", "1 bit signo, 11 bits exponente, 20 bits mantisa", "2 bits signo, 8 bits exponente, 22 bits mantisa"],
        answer: 1,
        explanation: "El formato IEEE 754 de 32 bits consta de 1 bit de signo, 8 bits de exponente (con sesgo 127) y 23 bits de mantisa normalizada."
      },
      {
        q: "¿Qué arquitectura se caracteriza porque únicamente las instrucciones LOAD y STORE acceden a memoria principal mientras todas las operaciones aritmético-lógicas se realizan entre registros?",
        options: ["CISC", "RISC", "MISD", "Microprogramada compleja"],
        answer: 1,
        explanation: "Las arquitecturas RISC siguen el diseño Load/Store (registro-registro), con instrucciones de longitud fija que facilitan la segmentación (pipelining)."
      }
    ]
  },
  {
    id: "esp-2",
    block: "esp",
    num: 2,
    title: "Procesadores, Memoria Interna, Buses, Interrupciones y DMA",
    epigrafe: "El procesador. La memoria interna: tipos y características. Los buses. Canales, interrupciones y acceso directo a memoria.",
    sections: [
      {
        heading: "1. Jerarquía de Memoria y Memoria Caché",
        content: `<p>La jerarquía de memoria equilibra velocidad, capacidad y coste por bit basándose en el <strong>principio de localidad de referencias</strong> (localidad temporal y espacial): <em>Registros CPU → Caché L1 → Caché L2 → Caché L3 → Memoria Principal (RAM) → Almacenamiento Secundario (NVMe/SSD/HDD)</em>.</p>
        <ul>
          <li><strong>SRAM (Static RAM):</strong> Basada en biestables (flip-flops). Muy rápida, no necesita refresco continuo, cara y de menor densidad. Se usa en <strong>memorias caché</strong>.</li>
          <li><strong>DRAM (Dynamic RAM):</strong> Basada en condensadores que pierden carga y requieren <strong>refresco periódico</strong>. Más barata y densa; se emplea en la <strong>memoria principal</strong> (DDR4, DDR5).</li>
          <li><strong>Memorias no volátiles:</strong> ROM, PROM, EPROM (borrado por luz ultravioleta), EEPROM (borrado eléctrico byte a byte) y Memoria Flash (NAND/NOR, borrado por bloques).</li>
          <li><strong>Correspondencia (mapeo) en Caché:</strong>
            <ul>
              <li><em>Directa:</em> Cada bloque de RAM solo puede ubicarse en una única línea fija de caché (rápida pero con alta tasa de conflictos).</li>
              <li><em>Totalmente asociativa:</em> Un bloque puede ir a cualquier línea de caché (requiere búsqueda paralela costosa en hardware).</li>
              <li><em>Asociativa por conjuntos (N-way set associative):</em> Compromiso óptimo: la caché se divide en conjuntos y cada bloque se mapea a un conjunto concreto, pudiendo ocupar cualquiera de sus $N$ vías.</li>
            </ul>
          </li>
          <li><strong>Políticas de escritura:</strong> <em>Write-through</em> (escritura simultánea en caché y RAM) y <em>Write-back</em> (se escribe solo en caché marcando el <em>dirty bit</em> y se vuelca a RAM al reemplazar el bloque).</li>
        </ul>`
      },
      {
        heading: "2. Buses del Sistema y Estándares de Interconexión",
        content: `<ul>
          <li><strong>Clasificación funcional:</strong> Bus de datos (ancho determina palabra transferida), bus de direcciones (ancho determina espacio direccionable) y bus de control (lectura/escritura, reloj, peticiones/concesiones de bus, interrupciones).</li>
          <li><strong>Arbitraje de bus:</strong> Centralizado (árbitro único mediante <em>Daisy Chain</em>, <em>Polling</em> o peticiones independientes) o Distribuido.</li>
          <li><strong>Buses modernos:</strong>
            <ul>
              <li><strong>PCI Express (PCIe):</strong> Interconexión serie punto a punto full-duplex basada en carriles (<em>lanes</em>: x1, x4, x8, x16) con topología en árbol y conmutador raíz (<em>Root Complex</em>).</li>
              <li><strong>NVMe (Non-Volatile Memory Express):</strong> Protocolo lógico diseñado específicamente para SSD sobre bus PCIe, reduciendo drásticamente la latencia frente a AHCI/SATA (soporta hasta 64K colas con 64K comandos por cola).</li>
              <li><strong>USB (Universal Serial Bus):</strong> Bus serie con topología en estrella jerárquica (hasta 127 dispositivos por controlador) con soporte <em>Plug & Play</em> y <em>Hot-Swap</em>.</li>
            </ul>
          </li>
        </ul>`
      },
      {
        heading: "3. Técnicas de Gestión de Entrada/Salida: Programada, Interrupciones, DMA y Canales",
        content: `<table class="data-table">
          <thead><tr><th>Técnica de E/S</th><th>Mecanismo y Papel de la CPU</th></tr></thead>
          <tbody>
            <tr><td><strong>E/S Programada (Polling)</strong></td><td>La CPU ejecuta un bucle consultando continuamente el registro de estado del controlador hasta que está listo. Desperdicia ciclos de CPU.</td></tr>
            <tr><td><strong>E/S por Interrupciones</strong></td><td>El controlador envía una señal (IRQ) a la CPU cuando está listo. La CPU suspende el programa actual, guarda su contexto (PC y registros), consulta el <strong>vector de interrupciones</strong>, ejecuta la <strong>ISR</strong> (rutina de servicio de interrupción) y restaura el contexto. La CPU sigue encargándose de transferir cada palabra de datos.</td></tr>
            <tr><td><strong>DMA (Acceso Directo a Memoria)</strong></td><td>Un controlador específico (DMAC) transfiere bloques completos de datos directamente entre el periférico y la RAM sin intervención de la CPU durante la transferencia (usando <em>robo de ciclo</em> o modo ráfaga), interrumpiendo a la CPU solo al inicio y al finalizar el bloque.</td></tr>
            <tr><td><strong>Canales de E/S (IOP)</strong></td><td>Procesadores especializados de E/S (típicos en mainframes) capaces de ejecutar sus propios programas de canal de forma autónoma para gestionar múltiples periféricos simultáneamente.</td></tr>
          </tbody>
        </table>`
      }
    ],
    examTips: `<ul>
      <li><strong>SRAM vs DRAM:</strong> Caché = SRAM (biestables, sin refresco). Memoria principal = DRAM (condensadores, requiere refresco).</li>
      <li><strong>DMA:</strong> Interviene la CPU solo al principio (programar dirección origen/destino y tamaño) y al final (interrupción de fin de transferencia); durante el envío usa <strong>robo de ciclo</strong> (<em>cycle stealing</em>) del bus de memoria.</li>
      <li><strong>Enmascaramiento:</strong> Las interrupciones enmascarables (INTR) pueden inhibirse mediante el flag de interrupciones de la CPU; las no enmascarables (NMI, fallos críticos de hardware) se atienden siempre.</li>
    </ul>`,
    questions: [
      {
        q: "¿Qué técnica de Entrada/Salida permite transferir bloques de datos directamente entre un periférico y la memoria principal sin que la CPU intervenga en cada palabra transferida?",
        options: ["E/S programada (Polling)", "DMA (Acceso Directo a Memoria)", "E/S mapeada en memoria", "Daisy Chain"],
        answer: 1,
        explanation: "El controlador DMA toma el control del bus (habitualmente mediante robo de ciclo) para mover bloques enteros entre el dispositivo y la RAM, interrumpiendo a la CPU únicamente al finalizar."
      },
      {
        q: "¿Por qué la memoria DRAM requiere ciclos periódicos de refresco a diferencia de la SRAM?",
        options: ["Porque está fabricada con puertas lógicas TTL", "Porque almacena cada bit como carga eléctrica en un condensador que tiende a descargarse", "Porque utiliza almacenamiento magnético", "Porque opera únicamente en modo asíncrono"],
        answer: 1,
        explanation: "Las celdas DRAM almacenan la información en pequeños condensadores que pierden su carga con el tiempo, exigiendo circuitos de refresco cada pocos milisegundos."
      },
      {
        q: "En el diseño de memorias caché, ¿en qué política de escritura se modifica únicamente el bloque en caché marcándolo con un bit de modificación (dirty bit) y solo se escribe en memoria principal cuando el bloque va a ser reemplazado?",
        options: ["Write-through (escritura inmediata)", "Write-back (post-escritura)", "Write-allocate", "Direct mapping"],
        answer: 1,
        explanation: "La política Write-back (post-escritura) reduce el tráfico hacia la memoria principal al diferir la actualización hasta el momento en que la línea de caché es desalojada."
      }
    ]
  },
  {
    id: "esp-3",
    block: "esp",
    num: 3,
    title: "Periféricos y Sistemas de Almacenamiento Masivo",
    epigrafe: "Periféricos. Conectividad. Sistemas de almacenamiento.",
    sections: [
      {
        heading: "1. Sistemas de Almacenamiento Masivo: Magnético, Óptico y Estado Sólido",
        content: `<ul>
          <li><strong>Discos Magnéticos (HDD):</strong> Platos recubiertos de material ferromagnético girando a velocidad constante (5.400, 7.200, 10.000 o 15.000 rpm). Estructura física: caras, pistas concéntricas, cilindros (conjunto de pistas a la misma distancia del eje en todos los platos) y sectores (unidad mínima física, tradicionalmente 512 bytes o 4 KiB en <em>Advanced Format</em>). Tiempo de acceso = <strong>Tiempo de búsqueda (seek) + Latencia rotacional + Tiempo de transferencia</strong>.</li>
          <li><strong>Discos de Estado Sólido (SSD):</strong> Basados en memoria <strong>NAND Flash</strong> (SLC: 1 bit/celda; MLC: 2 bits; TLC: 3 bits; QLC: 4 bits). Sin partes móviles. Requieren <strong>Wear Leveling</strong> (nivelación de desgaste), <strong>Garbage Collection</strong> y comando <strong>TRIM</strong> (el SO avisa al SSD de qué bloques han dejado de usarse para borrarlos por adelantado).</li>
          <li><strong>Almacenamiento Óptico:</strong> Lectura mediante láser: CD (700 MB, láser infrarrojo 780 nm), DVD (4,7 GB simple capa / 8,5 GB doble capa, láser rojo 650 nm), Blu-ray (25 GB simple / 50 GB doble capa, láser azul-violeta 405 nm).</li>
        </ul>`
      },
      {
        heading: "2. Niveles RAID (Redundant Array of Independent Disks)",
        content: `<table class="data-table">
          <thead><tr><th>Nivel RAID</th><th>Mín. Discos</th><th>Mecanismo y Tolerancia a Fallos</th><th>Capacidad Útil</th></tr></thead>
          <tbody>
            <tr><td><strong>RAID 0 (Striping)</strong></td><td>2</td><td>Distribución de datos en bandas sin redundancia. Máximo rendimiento, <strong>0 tolerancia a fallos</strong>.</td><td>$N \\times C$ (100%)</td></tr>
            <tr><td><strong>RAID 1 (Mirroring)</strong></td><td>2</td><td>Espejo exacto de datos. Soporta el fallo de 1 disco (en par).</td><td>$C$ (50% en 2 discos)</td></tr>
            <tr><td><strong>RAID 5</strong></td><td>3</td><td>Bandas con <strong>paridad distribuida</strong> entre todos los discos. Soporta el fallo de <strong>1 disco</strong>.</td><td>$(N - 1) \\times C$</td></tr>
            <tr><td><strong>RAID 6</strong></td><td>4</td><td>Bandas con <strong>doble paridad distribuida</strong>. Soporta el fallo simultáneo de <strong>2 discos</strong>.</td><td>$(N - 2) \\times C$</td></tr>
            <tr><td><strong>RAID 10 (1+0)</strong></td><td>4</td><td>Bandado (RAID 0) sobre parejas en espejo (RAID 1). Alto rendimiento y alta tolerancia (hasta 1 disco por cada espejo).</td><td>$(N / 2) \\times C$</td></tr>
          </tbody>
        </table>`
      },
      {
        heading: "3. Arquitecturas de Almacenamiento Empresarial: DAS, NAS y SAN",
        content: `<ul>
          <li><strong>DAS (Direct Attached Storage):</strong> Almacenamiento conectado directamente a un servidor (SATA, SAS, USB) sin red intermedia.</li>
          <li><strong>NAS (Network Attached Storage):</strong> Dispositivo de almacenamiento conectado a la red LAN (TCP/IP) que sirve <strong>ficheros</strong> a través de protocolos de red como <strong>SMB/CIFS</strong> (Windows) o <strong>NFS</strong> (Linux/Unix).</li>
          <li><strong>SAN (Storage Area Network):</strong> Red dedicada de alta velocidad que proporciona almacenamiento a <strong>nivel de bloque</strong> (el servidor ve los volúmenes como discos locales). Protocolos principales: <strong>Fibre Channel (FC)</strong> e <strong>iSCSI</strong> (encapsula comandos SCSI sobre redes IP estándar).</li>
        </ul>`
      },
      {
        heading: "4. Periféricos y Conectividad",
        content: `<ul>
          <li><strong>Interfaces de vídeo:</strong> HDMI (audio + vídeo digital sin comprimir), DisplayPort (soporte Daisy-Chain MST y altas tasas de refresco), USB-C con modo alternativo DisplayPort / Thunderbolt 3-4 (hasta 40 Gbps).</li>
          <li><strong>Impresoras y digitalización:</strong> Láser (tóner, tambor fotoconductor, fusor; alta velocidad y bajo coste por página), Inyección de tinta, Térmica (tickets/etiquetas). Escáneres con estándares <strong>TWAIN</strong> e <strong>ISIS</strong> y tecnología <strong>OCR</strong> (Reconocimiento Óptico de Caracteres).</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Diferencia clave NAS vs SAN:</strong> NAS trabaja a <strong>nivel de archivo</strong> (NFS, SMB/CIFS); SAN trabaja a <strong>nivel de bloque</strong> (Fibre Channel, iSCSI).</li>
      <li><strong>RAID 5 vs RAID 6:</strong> RAID 5 necesita mínimo <strong>3 discos</strong> y tolera 1 fallo; RAID 6 necesita mínimo <strong>4 discos</strong> y tolera 2 fallos simultáneos.</li>
      <li><strong>Comando TRIM:</strong> Exclusivo para SSD; permite al sistema operativo informar al controlador Flash qué bloques de datos ya no están en uso para optimizar el borrado previo.</li>
    </ul>`,
    questions: [
      {
        q: "¿Cuál es la diferencia fundamental entre una arquitectura de almacenamiento NAS y una SAN?",
        options: ["NAS ofrece almacenamiento a nivel de bloque y SAN a nivel de archivo", "NAS ofrece almacenamiento a nivel de archivo (NFS, SMB) y SAN a nivel de bloque (Fibre Channel, iSCSI)", "NAS requiere obligatoriamente fibra óptica y SAN solo funciona por Wi-Fi", "No existe diferencia, son términos sinónimos"],
        answer: 1,
        explanation: "NAS sirve sistemas de archivos compartidos sobre LAN (SMB/CIFS, NFS), mientras que SAN proporciona acceso a volúmenes a nivel de bloque mediante Fibre Channel o iSCSI."
      },
      {
        q: "Si disponemos de 4 discos duros de 2 TB cada uno y configuramos un arreglo RAID 5, ¿cuál será la capacidad útil total disponible?",
        options: ["8 TB", "6 TB", "4 TB", "2 TB"],
        answer: 1,
        explanation: "En RAID 5 la capacidad útil es (N - 1) × tamaño del disco, ya que el equivalente a un disco se destina a paridad distribuida: (4 - 1) × 2 TB = 6 TB."
      },
      {
        q: "¿Qué función cumple el comando TRIM en las unidades de estado sólido (SSD)?",
        options: ["Desfragmentar los sectores magnéticos", "Informar al controlador del SSD qué bloques de datos ya no están en uso para que pueda borrarlos anticipadamente", "Cifrar los datos mediante AES-256 por hardware", "Aumentar la velocidad de rotación de los platos"],
        answer: 1,
        explanation: "Dado que en memoria NAND Flash las páginas deben borrarse antes de reescribirse, TRIM evita la degradación de rendimiento indicando qué bloques fueron eliminados por el sistema de archivos."
      }
    ]
  },
  {
    id: "esp-4",
    block: "esp",
    num: 4,
    title: "El Ordenador Personal: Componentes, Arranque y Mantenimiento",
    epigrafe: "El ordenador personal. Componentes y arquitectura.",
    sections: [
      {
        heading: "1. Placa Base, Chipset y Factores de Forma",
        content: `<ul>
          <li><strong>Factores de forma principales:</strong> ATX (305 × 244 mm), Micro-ATX (244 × 244 mm), Mini-ITX (170 × 170 mm).</li>
          <li><strong>Evolución del Chipset:</strong> Antiguamente dividido en <em>Northbridge</em> (controlador de memoria y gráficos AGP/PCIe) y <em>Southbridge</em> (E/S lenta, SATA, USB, audio). En arquitecturas actuales, el controlador de memoria y los carriles PCIe principales están integrados dentro de la propia <strong>CPU</strong>, quedando un único chip auxiliar llamado <strong>PCH</strong> (<em>Platform Controller Hub</em> en Intel) o chipset de E/S (en AMD) conectado a la CPU mediante enlace DMI/PCIe.</li>
          <li><strong>Zócalos (Sockets):</strong> LGA (<em>Land Grid Array</em>: pines en la placa base, usado por Intel y AMD AM5), PGA (<em>Pin Grid Array</em>: pines en el procesador, usado hasta AMD AM4) y BGA (soldado en placa).</li>
        </ul>`
      },
      {
        heading: "2. Firmware de Arranque: BIOS vs. UEFI y Particionado MBR vs. GPT",
        content: `<table class="data-table">
          <thead><tr><th>Característica</th><th>BIOS Legacy + MBR</th><th>UEFI + GPT</th></tr></thead>
          <tbody>
            <tr><td><strong>Modo de ejecución y arquitectura</strong></td><td>Modo real de 16 bits, límite de 1 MB direccionable en arranque, interfaz texto.</td><td>Modo protegido de 32 o 64 bits, soporte gráfico y red, arquitectura modular con drivers propios.</td></tr>
            <tr><td><strong>Tabla de particiones y tamaño máx.</strong></td><td><strong>MBR</strong>: límite máximo de <strong>2 TB</strong> por disco y hasta <strong>4 particiones primarias</strong> (o 3 primarias + 1 extendida).</td><td><strong>GPT</strong> (GUID Partition Table): discos de hasta <strong>8 ZiB (9,4 ZB)</strong> y hasta <strong>128 particiones primarias</strong> por defecto sin particiones extendidas.</td></tr>
            <tr><td><strong>Seguridad de arranque</strong></td><td>Sin verificación criptográfica del cargador.</td><td><strong>Secure Boot</strong> (verifica firmas digitales de gestores de arranque y kernel mediante claves PK, KEK, db y dbx) y soporte integrado con chip <strong>TPM 2.0</strong>.</td></tr>
          </tbody>
        </table>`
      },
      {
        heading: "3. Secuencia de Arranque (Boot Process) y Gestión de Energía",
        content: `<ol>
          <li><strong>Encendido y Power Good:</strong> La fuente de alimentación (ATX) estabiliza voltajes (+12V, +5V, +3.3V) y envía la señal <em>Power Good</em> a la placa base.</li>
          <li><strong>POST (Power-On Self-Test):</strong> El firmware UEFI/BIOS verifica CPU, memoria RAM, tarjeta gráfica y dispositivos básicos (emitiendo códigos acústicos <em>beeps</em> o LEDs de diagnóstico en caso de fallo).</li>
          <li><strong>Carga del Bootloader:</strong> En UEFI, lee la partición <strong>ESP (EFI System Partition, formateada en FAT32)</strong> y ejecuta el gestor de arranque (<em>Windows Boot Manager</em> o <em>GRUB2</em> en Linux).</li>
          <li><strong>Carga del Kernel e inicialización del SO:</strong> El gestor carga el núcleo del sistema operativo en memoria y transfiere el control al primer proceso de usuario (<code>systemd</code> / PID 1 en Linux o <code>smss.exe</code> / <code>wininit.exe</code> en Windows).</li>
          <li><strong>Estándar ACPI:</strong> Gestiona estados de energía del sistema: <strong>S0</strong> (Encendido), <strong>S3</strong> (Suspender a RAM), <strong>S4</strong> (Hibernar a disco) y <strong>S5</strong> (Apagado total).</li>
        </ol>`
      }
    ],
    examTips: `<ul>
      <li><strong>Límites MBR vs GPT:</strong> MBR soporta máximo <strong>2 TB</strong> y <strong>4 particiones primarias</strong>; GPT soporta hasta <strong>128 particiones</strong> y capacidades de zettabytes.</li>
      <li><strong>Formato de la partición EFI (ESP):</strong> Debe estar formateada en <strong>FAT32</strong> para que el firmware UEFI pueda leerla de forma nativa.</li>
      <li><strong>Estados ACPI:</strong> S3 = Suspensión en RAM; S4 = Hibernación (volcado de RAM a disco sin consumo eléctrico).</li>
    </ul>`,
    questions: [
      {
        q: "¿Cuál es el límite máximo de tamaño de disco direccionable y de particiones primarias en una tabla de particiones MBR tradicional?",
        options: ["2 TB y 4 particiones primarias", "4 TB y 8 particiones primarias", "2 TB y 128 particiones primarias", "16 TB y 4 particiones primarias"],
        answer: 0,
        explanation: "MBR utiliza direcciones de sector de 32 bits (con sectores de 512 bytes, 2^32 × 512 B = 2 TiB) y dispone de espacio en la tabla para un máximo de 4 entradas de partición primaria."
      },
      {
        q: "¿En qué sistema de archivos debe estar formateada obligatoriamente la partición del sistema EFI (ESP) en un arranque UEFI estándar?",
        options: ["NTFS", "EXT4", "FAT32", "exFAT"],
        answer: 2,
        explanation: "La especificación UEFI exige soporte nativo de lectura del sistema de archivos FAT32 para la partición EFI System Partition (ESP)."
      },
      {
        q: "Según el estándar de gestión de energía ACPI, ¿qué estado corresponde a la hibernación (volcado del contenido de la memoria RAM al disco duro con apagado de alimentación)?",
        options: ["Estado S0", "Estado S1", "Estado S3", "Estado S4"],
        answer: 3,
        explanation: "En ACPI, S0 es encendido operativo, S3 es suspensión en RAM y S4 es hibernación (suspensión en disco)."
      }
    ]
  },
  {
    id: "esp-5",
    block: "esp",
    num: 5,
    title: "Estructuras de Datos, Algoritmia y Formatos de Intercambio",
    epigrafe: "Estructuras de datos. Organización de la información. Formatos de datos y de intercambio.",
    sections: [
      {
        heading: "1. Estructuras de Datos Lineales y No Lineales",
        content: `<ul>
          <li><strong>Estructuras Lineales:</strong>
            <ul>
              <li><em>Arrays (Vectores/Matrices):</em> Almacenamiento contiguo en memoria. Acceso directo por índice en tiempo constante $O(1)$; inserción/borrado costoso $O(n)$.</li>
              <li><em>Listas enlazadas (simples, dobles, circulares):</em> Nodos dispersos en memoria unidos por punteros. Inserción/eliminación en $O(1)$ si se conoce el nodo; búsqueda secuencial $O(n)$.</li>
              <li><em>Pilas (Stacks):</em> Política <strong>LIFO</strong> (<em>Last In, First Out</em>). Operaciones: <code>push</code>, <code>pop</code>, <code>peek</code>. Uso: pila de llamadas a funciones, evaluación de expresiones, deshacer (Undo).</li>
              <li><em>Colas (Queues):</em> Política <strong>FIFO</strong> (<em>First In, First Out</em>). Operaciones: <code>enqueue</code>, <code>dequeue</code>. Variantes: colas circulares, de prioridad y colas dobles (<em>Deque</em>).</li>
            </ul>
          </li>
          <li><strong>Estructuras No Lineales:</strong>
            <ul>
              <li><em>Tablas Hash:</em> Asocian claves a valores mediante una función hash. Acceso promedio $O(1)$. Resolución de colisiones mediante encadenamiento separado (listas) o direccionamiento abierto (sondeo lineal, cuadrático, doble hashing).</li>
              <li><em>Árboles Binarios de Búsqueda (ABB / BST):</em> Subárbol izquierdo contiene claves menores y subárbol derecho claves mayores. Recorridos en profundidad: <strong>Preorden</strong> (Raíz-Izq-Der), <strong>Inorden</strong> (Izq-Raíz-Der —devuelve elementos ordenados en un ABB—) y <strong>Postorden</strong> (Izq-Der-Raíz). Recorrido en anchura (por niveles, usa una cola).</li>
              <li><em>Árboles Balanceados:</em> <strong>AVL</strong> (diferencia de altura entre subárboles $\\le 1$) y <strong>Árboles Rojo-Negro</strong> (garantizan $O(\\log n)$ en búsqueda, inserción y borrado). <strong>Árboles B y B+</strong>: optimizados para acceso a disco e índices de bases de datos (en B+ todos los datos residen en las hojas enlazadas).</li>
              <li><em>Grafos:</em> Conjunto de vértices $V$ y aristas $E$ (dirigidos/no dirigidos, ponderados). Representación mediante matriz de adyacencia ($O(V^2)$) o lista de adyacencia ($O(V+E)$). Algoritmos: BFS (anchura), DFS (profundidad), Dijkstra (camino mínimo sin pesos negativos).</li>
            </ul>
          </li>
        </ul>`
      },
      {
        heading: "2. Complejidad Algorítmica y Algoritmos de Ordenación",
        content: `<table class="data-table">
          <thead><tr><th>Algoritmo</th><th>Caso Promedio</th><th>Peor Caso</th><th>Estable</th></tr></thead>
          <tbody>
            <tr><td><strong>Burbuja (Bubble Sort)</strong></td><td>$O(n^2)$</td><td>$O(n^2)$</td><td>Sí</td></tr>
            <tr><td><strong>Inserción (Insertion Sort)</strong></td><td>$O(n^2)$</td><td>$O(n^2)$</td><td>Sí</td></tr>
            <tr><td><strong>Selección (Selection Sort)</strong></td><td>$O(n^2)$</td><td>$O(n^2)$</td><td>No</td></tr>
            <tr><td><strong>QuickSort</strong></td><td>$O(n \\log n)$</td><td>$O(n^2)$</td><td>No</td></tr>
            <tr><td><strong>MergeSort</strong></td><td>$O(n \\log n)$</td><td>$O(n \\log n)$</td><td>Sí</td></tr>
            <tr><td><strong>HeapSort</strong></td><td>$O(n \\log n)$</td><td>$O(n \\log n)$</td><td>No</td></tr>
          </tbody>
        </table>`
      },
      {
        heading: "3. Formatos de Datos y de Intercambio",
        content: `<ul>
          <li><strong>CSV (Comma-Separated Values):</strong> Texto plano tabular delimitado por comas o punto y coma (RFC 4180). Ligero pero sin jerarquía ni tipado nativo.</li>
          <li><strong>XML (eXtensible Markup Language):</strong> Lenguaje de marcado extensible estructurado en árbol. Validación mediante <strong>DTD</strong> o <strong>XML Schema (XSD)</strong>; consulta mediante <strong>XPath</strong> y transformación con <strong>XSLT</strong>.</li>
          <li><strong>JSON (JavaScript Object Notation):</strong> Formato ligero basado en pares clave-valor y arrays (RFC 8259). Tipos nativos: string, number, boolean, null, object y array. Estándar de facto en APIs REST.</li>
          <li><strong>YAML (YAML Ain't Markup Language):</strong> Superconjunto de JSON legible para humanos basado en indentación por espacios (muy usado en Docker, Kubernetes y Ansible).</li>
          <li><strong>Formatos binarios:</strong> Protocol Buffers (Protobuf, Google), Apache Avro y MessagePack (alta eficiencia en serialización).</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Recorrido Inorden en un Árbol Binario de Búsqueda (ABB):</strong> Siempre devuelve los elementos ordenados de menor a mayor.</li>
      <li><strong>MergeSort vs QuickSort:</strong> MergeSort garantiza $O(n \\log n)$ incluso en el peor caso y es estable, pero requiere $O(n)$ memoria adicional; QuickSort es in-place pero su peor caso es $O(n^2)$.</li>
      <li><strong>Índices de Bases de Datos:</strong> Utilizan <strong>Árboles B+</strong> porque mantienen los nodos hoja enlazados secuencialmente, acelerando las consultas por rango.</li>
    </ul>`,
    questions: [
      {
        q: "¿Qué recorrido de un Árbol Binario de Búsqueda (ABB) devuelve todas sus claves ordenadas de forma ascendente?",
        options: ["Preorden (Raíz - Izquierda - Derecha)", "Inorden (Izquierda - Raíz - Derecha)", "Postorden (Izquierda - Derecha - Raíz)", "Recorrido en anchura por niveles"],
        answer: 1,
        explanation: "Al visitar primero el subárbol izquierdo (menores), luego la raíz y finalmente el subárbol derecho (mayores), el recorrido Inorden produce la secuencia ordenada."
      },
      {
        q: "¿Cuál es la complejidad temporal en el peor caso del algoritmo de ordenación MergeSort?",
        options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
        answer: 1,
        explanation: "MergeSort divide siempre el problema en dos mitades iguales y las fusiona en tiempo lineal, garantizando una complejidad O(n log n) en el mejor, promedio y peor caso."
      },
      {
        q: "¿Qué estructura de datos funciona bajo una política LIFO (Last In, First Out)?",
        options: ["Cola (Queue)", "Pila (Stack)", "Tabla Hash", "Grafo dirigido"],
        answer: 1,
        explanation: "La Pila (Stack) sigue la disciplina LIFO: el último elemento apilado (push) es el primero en ser desapilado (pop)."
      }
    ]
  },
  {
    id: "esp-6",
    block: "esp",
    num: 6,
    title: "Sistemas Operativos: Windows, Linux, Virtualización y Contenedores",
    epigrafe: "Sistemas operativos. Características y elementos constitutivos. Sistemas Windows. Sistemas Unix y Linux. Sistemas operativos móviles. Virtualización. Contenedores.",
    sections: [
      {
        heading: "1. Arquitectura y Gestión de Recursos de un Sistema Operativo",
        content: `<ul>
          <li><strong>Tipos de Kernel:</strong> <em>Monolítico</em> (Linux, Unix tradicional —todos los servicios del SO en espacio de kernel con carga dinámica de módulos—), <em>Microkernel</em> (Minix, QNX —solo IPC, planificación básica y gestión mínima de memoria en modo kernel; el resto en espacio de usuario—) e <em>Híbrido</em> (Windows NT, macOS XNU).</li>
          <li><strong>Gestión de Procesos e Hilos:</strong> Estados del proceso (Nuevo → Listo → En ejecución → Bloqueado/Esperando → Terminado). Contexto guardado en el <strong>PCB</strong> (<em>Process Control Block</em>). Los <strong>hilos (threads)</strong> comparten el espacio de direcciones, archivos abiertos y datos globales del proceso, pero tienen su propio contador de programa, registros y pila.</li>
          <li><strong>Planificación de CPU:</strong> FCFS (FIFO), SJF (trabajo más corto primero), SRTF (expropiativo), Round Robin (turno rotatorio con <em>quantum</em> de tiempo) y Colas multinivel realimentadas.</li>
          <li><strong>Gestión de Memoria:</strong> Paginación (división en marcos y páginas de tamaño fijo, sin fragmentación externa, usa tabla de páginas y <strong>TLB</strong>), Segmentación (bloques lógicos de tamaño variable) y Memoria Virtual (intercambio de páginas a disco —<em>swap</em>—; exceso de fallos de página provoca <em>thrashing</em> o hiperpaginación).</li>
        </ul>`
      },
      {
        heading: "2. Sistemas Windows y Sistemas Unix/Linux",
        content: `<table class="data-table">
          <thead><tr><th>Aspecto</th><th>Windows (Server / Desktop)</th><th>GNU/Linux</th></tr></thead>
          <tbody>
            <tr><td><strong>Sistemas de Archivos</strong></td><td><strong>NTFS</strong> (journaling, ACLs granulares, cifrado EFS, compresión, cuotas), ReFS (resiliente), FAT32/exFAT.</td><td><strong>ext4</strong> (journaling, extents), <strong>XFS</strong> (alto rendimiento), Btrfs / ZFS (snapshots, copy-on-write).</td></tr>
            <tr><td><strong>Estructura y Administración</strong></td><td>Basado en letras de unidad (C:\\), Registro de Windows (HKLM, HKCU...), Servicios (<code>services.msc</code>), PowerShell y Directorio Activo (Active Directory, LDAP, Kerberos).</td><td>Jerarquía única desde raíz <code>/</code> (estándar <strong>FHS</strong>: <code>/bin</code>, <code>/etc</code>, <code>/var</code>, <code>/usr</code>, <code>/home</code>, <code>/proc</code>, <code>/dev</code>). Permisos <code>rwx</code> (propietario, grupo, otros) + bits especiales (SUID=4, SGID=2, Sticky Bit=1).</td></tr>
            <tr><td><strong>Sistemas Móviles</strong></td><td colspan="2"><strong>Android:</strong> Basado en kernel Linux, máquina virtual <strong>ART</strong> (Android Runtime, compilación AOT/JIT), aplicaciones empaquetadas en APK/AAB. <strong>iOS:</strong> Basado en kernel híbrido <strong>XNU</strong> (Darwin/Mach), sandboxing estricto de aplicaciones.</td></tr>
          </tbody>
        </table>`
      },
      {
        heading: "3. Virtualización y Contenedores",
        content: `<ul>
          <li><strong>Hipervisores (VMM):</strong>
            <ul>
              <li><em>Tipo 1 (Bare-metal / Nativos):</em> Se ejecutan directamente sobre el hardware físico (<strong>VMware ESXi, Microsoft Hyper-V, KVM, Citrix XenServer</strong>).</li>
              <li><em>Tipo 2 (Hosted / Alojados):</em> Se ejecutan como una aplicación sobre un SO anfitrión (<strong>VirtualBox, VMware Workstation</strong>).</li>
            </ul>
          </li>
          <li><strong>Contenedores (Docker, Podman, Kubernetes):</strong> A diferencia de las máquinas virtuales (que virtualizan hardware y ejecutan un SO invitado completo), los contenedores <strong>comparten el kernel del sistema operativo anfitrión</strong>, aislando procesos en espacio de usuario mediante características del kernel Linux: <strong>Namespaces</strong> (aislamiento de PID, red, montaje, usuarios) y <strong>cgroups</strong> (control groups: limitación de CPU, RAM e I/O).</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Permisos octales Linux:</strong> <code>r=4, w=2, x=1</code>. Ejemplo: <code>chmod 750</code> = propietario <code>rwx</code> (7), grupo <code>r-x</code> (5), otros <code>---</code> (0). Sticky bit (<code>1777</code> en <code>/tmp</code>) impide que un usuario borre archivos de otro en un directorio compartido.</li>
      <li><strong>Contenedores vs Máquinas Virtuales:</strong> Los contenedores NO llevan kernel propio, comparten el del host gracias a <strong>namespaces</strong> y <strong>cgroups</strong>.</li>
      <li><strong>KVM y Hyper-V:</strong> Son hipervisores de <strong>Tipo 1</strong> (bare-metal).</li>
    </ul>`,
    questions: [
      {
        q: "¿Qué dos mecanismos del kernel de Linux proporcionan el aislamiento de procesos y la limitación de recursos (CPU, memoria) en los contenedores Docker?",
        options: ["SELinux y AppArmor", "Namespaces y cgroups", "Inodos y superbloques", "GRUB2 y systemd"],
        answer: 1,
        explanation: "Los Namespaces aíslan lo que un proceso puede ver (árbol de procesos, red, puntos de montaje) y los cgroups (control groups) limitan los recursos físicos que puede consumir."
      },
      {
        q: "En un sistema Linux, ¿qué efecto tiene establecer el permiso especial Sticky Bit (valor octal 1, por ejemplo chmod 1777) sobre un directorio como /tmp?",
        options: ["Todos los archivos creados dentro se ejecutan con permisos de root", "Solo el propietario de un archivo (o root) puede borrarlo o renombrarlo dentro de ese directorio", "Se impide la creación de subdirectorios", "Los archivos nuevos heredan automáticamente el grupo del directorio"],
        answer: 1,
        explanation: "El Sticky Bit en directorios compartidos restringe el borrado o renombrado de ficheros exclusivamente a su propietario, al propietario del directorio o al superusuario root."
      },
      {
        q: "¿Cuál de los siguientes hipervisores se clasifica como de Tipo 1 (bare-metal o nativo)?",
        options: ["Oracle VM VirtualBox", "VMware Workstation Player", "VMware ESXi", "QEMU en modo emulación de usuario"],
        answer: 2,
        explanation: "VMware ESXi (junto con Hyper-V o KVM) es un hipervisor de Tipo 1 que se instala directamente sobre el hardware sin requerir un sistema operativo anfitrión previo."
      }
    ]
  },
  {
    id: "esp-7",
    block: "esp",
    num: 7,
    title: "Paradigmas de Programación, Diseño Orientado a Objetos y Patrones",
    epigrafe: "Conceptos y paradigmas de programación. Programación estructurada y programación orientada a objetos.",
    sections: [
      {
        heading: "1. Paradigmas de Programación y Compilación vs. Interpretación",
        content: `<ul>
          <li><strong>Imperativo / Procedimental:</strong> Describe cómo realizar el cómputo mediante secuencia de instrucciones que mutan el estado (C, Pascal).</li>
          <li><strong>Programación Estructurada (Teorema de Böhm-Jacopini):</strong> Todo programa puede construirse combinando únicamente tres estructuras de control: <strong>secuencia, selección (condicionales) e iteración (bucles)</strong>, eliminando el salto incondicional (<code>GOTO</code>).</li>
          <li><strong>Orientado a Objetos (POO):</strong> Organiza el software en torno a objetos que encapsulan estado (atributos) y comportamiento (métodos).</li>
          <li><strong>Funcional:</strong> Basado en funciones puras (sin efectos secundarios), inmutabilidad de datos y funciones de orden superior (Haskell, Lisp, programación funcional en Java Streams/JS).</li>
          <li><strong>Declarativo / Lógico:</strong> Describe qué resultado se desea obtener, no los pasos detallados (SQL, Prolog, HTML).</li>
          <li><strong>Compilados vs. Interpretados vs. Híbridos (Bytecode):</strong> Los compilados traducen todo el código fuente a código máquina nativo antes de ejecutar (C, C++, Rust); los interpretados ejecutan instrucción a instrucción en tiempo real (Python, Bash); los híbridos compilan a código intermedio (<em>Bytecode</em>) ejecutado por una máquina virtual con compilación <strong>JIT</strong> (Java JVM, C# CLR).</li>
        </ul>`
      },
      {
        heading: "2. Los Cuatro Pilares de la Programación Orientada a Objetos",
        content: `<ul>
          <li><strong>Abstracción:</strong> Modelar las características esenciales de una entidad del mundo real ignorando detalles irrelevantes (clases abstractas e interfaces).</li>
          <li><strong>Encapsulación:</strong> Ocultar el estado interno de un objeto exponiendo solo una interfaz controlada mediante modificadores de visibilidad (<code>private</code>, <code>protected</code>, <code>public</code>).</li>
          <li><strong>Herencia:</strong> Mecanismo por el cual una subclase adquiere atributos y métodos de una superclase (relación <em>"es un"</em>). En Java y C# la herencia de clases es simple (una sola superclase), permitiendo múltiple implementación de interfaces.</li>
          <li><strong>Polimorfismo:</strong> Capacidad de un mismo mensaje o interfaz para comportarse de distinta manera según el objeto receptor. Incluye <strong>sobrecarga (overloading)</strong> (polimorfismo estático: mismo nombre, distintos parámetros) y <strong>sobrescritura (overriding)</strong> (polimorfismo dinámico: redefinición en subclase resuelta en tiempo de ejecución mediante enlace dinámico).</li>
        </ul>`
      },
      {
        heading: "3. Principios SOLID y Patrones de Diseño GoF",
        content: `<ul>
          <li><strong>Principios SOLID:</strong>
            <ul>
              <li><strong>S</strong>RP (Single Responsibility): Una clase debe tener una única razón para cambiar.</li>
              <li><strong>O</strong>CP (Open/Closed): Abierto para extensión, cerrado para modificación.</li>
              <li><strong>L</strong>SP (Liskov Substitution): Los objetos de una subclase deben poder sustituir a los de su superclase sin alterar la corrección del programa.</li>
              <li><strong>I</strong>SP (Interface Segregation): Muchas interfaces específicas son mejores que una interfaz general monolítica.</li>
              <li><strong>D</strong>IP (Dependency Inversion): Depender de abstracciones (interfaces), no de concreciones.</li>
            </ul>
          </li>
          <li><strong>Patrones de Diseño (Gang of Four - GoF):</strong>
            <ul>
              <li><em>Creacionales:</em> <strong>Singleton</strong> (instancia única global), <strong>Factory Method / Abstract Factory</strong> (desacopla creación de objetos), Builder, Prototype.</li>
              <li><em>Estructurales:</em> <strong>Adapter</strong> (adapta interfaces incompatibles), <strong>Decorator</strong> (añade funcionalidad dinámicamente envolviendo objetos), Facade, Proxy.</li>
              <li><em>De Comportamiento:</em> <strong>Observer</strong> (suscripción/notificación de eventos), <strong>Strategy</strong> (intercambia algoritmos en tiempo de ejecución), Iterator, Command.</li>
            </ul>
          </li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Teorema de Böhm-Jacopini:</strong> Secuencia, selección e iteración (tres estructuras básicas de la programación estructurada).</li>
      <li><strong>Overloading vs Overriding:</strong> Sobrecarga (<em>overloading</em>) se resuelve en tiempo de compilación; sobrescritura (<em>overriding</em>) es polimorfismo dinámico resuelto en tiempo de ejecución.</li>
      <li><strong>Patrones GoF más preguntados:</strong> Singleton (creacional), Adapter/Facade (estructurales), Observer/Strategy (comportamiento).</li>
    </ul>`,
    questions: [
      {
        q: "Según el Teorema de la Programación Estructurada de Böhm-Jacopini, ¿cuáles son las tres únicas estructuras de control necesarias para expresar cualquier algoritmo computable?",
        options: ["Secuencia, selección e iteración", "Secuencia, recursividad y salto condicional", "Clases, herencia y polimorfismo", "Variables, funciones y punteros"],
        answer: 0,
        explanation: "El teorema demuestra que toda función computable puede implementarse combinando únicamente secuencia, selección (if/switch) e iteración (bucles)."
      },
      {
        q: "¿A qué categoría de patrones de diseño (Gang of Four) pertenece el patrón Observer?",
        options: ["Creacional", "Estructural", "De comportamiento", "Arquitectónico"],
        answer: 2,
        explanation: "Observer es un patrón de comportamiento que define una dependencia uno-a-muchos para que cuando un objeto cambie de estado, todos sus suscriptores sean notificados automáticamente."
      },
      {
        q: "¿Qué principio SOLID establece que las entidades de software deben estar abiertas para su extensión pero cerradas para su modificación?",
        options: ["Single Responsibility Principle (SRP)", "Open/Closed Principle (OCP)", "Liskov Substitution Principle (LSP)", "Dependency Inversion Principle (DIP)"],
        answer: 1,
        explanation: "El principio Abierto/Cerrado (OCP) permite añadir nuevo comportamiento mediante herencia o composición sin modificar el código fuente existente ya probado."
      }
    ]
  },
  {
    id: "esp-8",
    block: "esp",
    num: 8,
    title: "Desarrollo Web: HTML5, CSS3, JavaScript y Frameworks",
    epigrafe: "Desarrollo web: lenguajes, frameworks y librerías. Navegadores web.",
    sections: [
      {
        heading: "1. Arquitectura Web y Funcionamiento de los Navegadores",
        content: `<p>La web opera bajo el modelo cliente-servidor sobre HTTP/HTTPS. Cuando un navegador recibe recursos, sigue el <strong>Critical Rendering Path</strong>:</p>
        <ol>
          <li>Parsea el HTML y construye el árbol <strong>DOM</strong> (<em>Document Object Model</em>).</li>
          <li>Parsea el CSS y construye el árbol <strong>CSSOM</strong> (<em>CSS Object Model</em>).</li>
          <li>Combina DOM + CSSOM para formar el <strong>Render Tree</strong> (solo nodos visibles).</li>
          <li>Calcula la geometría y posición exacta de cada elemento (<strong>Layout / Reflow</strong>).</li>
          <li>Pinta los píxeles en pantalla (<strong>Paint / Compositing</strong>).</li>
        </ol>
        <p><strong>Almacenamiento en el navegador:</strong> <em>Cookies</em> (hasta ~4 KB, se envían al servidor en cada petición HTTP; atributos <code>HttpOnly</code>, <code>Secure</code>, <code>SameSite</code>), <em>localStorage</em> (persistente sin caducidad, ~5-10 MB, por origen), <em>sessionStorage</em> (vive mientras dura la pestaña) e <em>IndexedDB</em> (base de datos NoSQL transaccional en cliente).</p>`
      },
      {
        heading: "2. Lenguajes Base del Frontend: HTML5, CSS3 y JavaScript (ES6+)",
        content: `<ul>
          <li><strong>HTML5:</strong> Estructura semántica (<code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;footer&gt;</code>), APIs nativas (Canvas, SVG, Geolocation, WebSockets, Web Workers para hilos en segundo plano, Service Workers para PWAs y caché offline).</li>
          <li><strong>CSS3:</strong> Especificidad de selectores (<code>!important</code> > estilos en línea > ID <code>#</code> > Clase/Atributo/Pseudoclase <code>.</code> > Etiqueta/Pseudoelemento). Modelo de cajas (<code>box-sizing: border-box</code>), sistemas de maquetación modernos: <strong>Flexbox</strong> (unidimensional: fila o columna) y <strong>CSS Grid</strong> (bidimensional: filas y columnas simultáneas), y <em>Media Queries</em> para diseño responsivo (<em>Mobile First</em>).</li>
          <li><strong>JavaScript (ECMAScript):</strong> Lenguaje multiparadigma, de tipado dinámico y ejecución <strong>monohilo basada en el Event Loop</strong> (<em>Call Stack</em> + <em>Web APIs</em> + <em>Microtask Queue</em> para Promesas <code>async/await</code> + <em>Macrotask Queue</em> para <code>setTimeout</code>/eventos).</li>
        </ul>`
      },
      {
        heading: "3. Frameworks, Librerías y Seguridad Web",
        content: `<ul>
          <li><strong>Frontend (SPA / SSR):</strong> <strong>Angular</strong> (framework completo basado en TypeScript desarrollado por Google), <strong>React</strong> (librería declarativa basada en componentes y Virtual DOM mantenida por Meta) y <strong>Vue.js</strong> (framework progresivo). Estrategias de renderizado: CSR (<em>Client-Side Rendering</em>), SSR (<em>Server-Side Rendering</em>) y SSG (<em>Static Site Generation</em>).</li>
          <li><strong>Backend Web:</strong> Node.js (Express, NestJS), Spring Boot (Java), Django/FastAPI (Python), ASP.NET Core (C#), Laravel (PHP).</li>
          <li><strong>CORS (Cross-Origin Resource Sharing):</strong> Mecanismo basado en cabeceras HTTP (<code>Access-Control-Allow-Origin</code>) que permite a un servidor indicar qué orígenes distintos al suyo (esquema + dominio + puerto) tienen permiso para cargar recursos.</li>
          <li><strong>Vulnerabilidades Web (OWASP Top 10):</strong> Inyección SQL, <strong>XSS</strong> (<em>Cross-Site Scripting</em>: inyección de JS malicioso en páginas vistas por otros usuarios; mitigación mediante escape de salida y CSP), <strong>CSRF</strong> (<em>Cross-Site Request Forgery</em>: forzar peticiones autenticadas sin consentimiento; mitigación con tokens anti-CSRF y cookie <code>SameSite=Strict/Lax</code>).</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Cookie HttpOnly:</strong> Impide que JavaScript acceda a la cookie mediante <code>document.cookie</code>, protegiendo los tokens de sesión frente a ataques <strong>XSS</strong>.</li>
      <li><strong>Flexbox vs Grid:</strong> Flexbox es unidimensional (1 eje principal); CSS Grid es bidimensional (filas y columnas a la vez).</li>
      <li><strong>Origen en CORS:</strong> Dos URLs tienen el mismo origen solo si coinciden exactamente en <strong>protocolo (esquema), dominio (host) y puerto</strong>.</li>
    </ul>`,
    questions: [
      {
        q: "¿Qué atributo de una cookie HTTP impide que sea leída mediante código JavaScript (document.cookie), mitigando el robo de sesión ante ataques XSS?",
        options: ["Secure", "HttpOnly", "SameSite=None", "Max-Age"],
        answer: 1,
        explanation: "La bandera HttpOnly prohíbe el acceso a la cookie desde scripts en el lado del cliente, enviándose únicamente en las peticiones HTTP al servidor."
      },
      {
        q: "¿Qué elementos determinan exactamente un 'Origen' (Origin) en la política de seguridad del navegador (Same-Origin Policy / CORS)?",
        options: ["Dominio y dirección IP", "Protocolo (esquema), dominio (host) y puerto", "Dominio y ruta (path) de la URL", "Únicamente el nombre de dominio de segundo nivel"],
        answer: 1,
        explanation: "Dos URLs comparten origen únicamente si tienen exactamente el mismo esquema (http/https), el mismo host y el mismo puerto."
      },
      {
        q: "¿Cuál es la principal diferencia entre localStorage y sessionStorage en HTML5?",
        options: ["localStorage solo guarda números y sessionStorage solo texto", "localStorage persiste aunque se cierre el navegador, mientras que sessionStorage se borra al cerrar la pestaña o ventana", "sessionStorage tiene capacidad ilimitada y localStorage solo 4 KB", "localStorage se envía al servidor en cada petición HTTP"],
        answer: 1,
        explanation: "Ambos ofrecen unos 5-10 MB por origen y no se envían en las cabeceras HTTP, pero sessionStorage limita su ciclo de vida a la sesión de la pestaña actual."
      }
    ]
  },
  {
    id: "esp-9",
    block: "esp",
    num: 9,
    title: "Desarrollo de Aplicaciones para Dispositivos Móviles",
    epigrafe: "Desarrollo de aplicaciones para dispositivos móviles.",
    sections: [
      {
        heading: "1. Enfoques de Desarrollo Móvil",
        content: `<table class="data-table">
          <thead><tr><th>Enfoque</th><th>Tecnologías</th><th>Ventajas e Inconvenientes</th></tr></thead>
          <tbody>
            <tr><td><strong>Nativo</strong></td><td><strong>Android:</strong> Kotlin / Java (Android Studio, Jetpack Compose).<br><strong>iOS:</strong> Swift / Objective-C (Xcode, SwiftUI).</td><td>Máximo rendimiento, acceso inmediato a todas las APIs del hardware y experiencia de usuario nativa pura. Requiere mantener dos bases de código independientes.</td></tr>
            <tr><td><strong>Multiplataforma Compilado / Nativo</strong></td><td><strong>Flutter</strong> (Dart, motor gráfico Impeller/Skia) y <strong>React Native</strong> (TypeScript/JS, puente/JSI a componentes nativos), .NET MAUI.</td><td>Una sola base de código compartida con rendimiento muy cercano al nativo y despliegue en iOS y Android.</td></tr>
            <tr><td><strong>Híbrido (WebView)</strong></td><td>Apache Cordova, Ionic, Capacitor.</td><td>Aplicación web (HTML/CSS/JS) empaquetada dentro de un contenedor nativo (WebView) con plugins para cámara/GPS. Menor rendimiento gráfico en animaciones complejas.</td></tr>
            <tr><td><strong>PWA (Progressive Web App)</strong></td><td>Web estándar + <code>manifest.json</code> + <strong>Service Workers</strong> + HTTPS.</td><td>Instalable desde el navegador sin pasar por tiendas oficiales, soporte offline y notificaciones push, pero con acceso más limitado a hardware específico en iOS.</td></tr>
          </tbody>
        </table>`
      },
      {
        heading: "2. Arquitectura de Android: Componentes Fundamentales",
        content: `<p>Toda aplicación Android se estructura en torno a 4 componentes principales declarados en el fichero <strong><code>AndroidManifest.xml</code></strong>:</p>
        <ul>
          <li><strong>Activity:</strong> Representa una pantalla individual con interfaz de usuario. Ciclo de vida controlado por callbacks: <code>onCreate()</code> → <code>onStart()</code> → <code>onResume()</code> (activa en primer plano) → <code>onPause()</code> → <code>onStop()</code> → <code>onDestroy()</code>.</li>
          <li><strong>Service:</strong> Componente que ejecuta operaciones de larga duración en segundo plano sin interfaz gráfica (ej. reproducción de música, sincronización).</li>
          <li><strong>Broadcast Receiver:</strong> Componente que responde a mensajes de difusión (<em>intents</em>) globales del sistema o de otras apps (ej. batería baja, conexión Wi-Fi activada, arranque completado).</li>
          <li><strong>Content Provider:</strong> Gestiona y comparte conjuntos estructurados de datos entre distintas aplicaciones de forma segura mediante URIs (ej. contactos del teléfono).</li>
          <li><strong>Intents:</strong> Mensajes asíncronos utilizados para activar Activities, Services o Broadcast Receivers (pueden ser <em>explícitos</em> indicando la clase destino o <em>implícitos</em> declarando una acción general).</li>
        </ul>`
      },
      {
        heading: "3. Publicación, Seguridad y Distribución en Móviles",
        content: `<ul>
          <li><strong>Empaquetado y Firma:</strong> En Android se genera un <strong>AAB (Android App Bundle)</strong> o <strong>APK</strong> firmado digitalmente con certificado del desarrollador (Google Play App Signing). En iOS se empaqueta como <strong>IPA</strong> firmado con certificados y <em>Provisioning Profiles</em> de Apple Developer.</li>
          <li><strong>Seguridad en Móviles:</strong> Cada app se ejecuta en su propio <em>Sandbox</em> con un UID de usuario único en Android. Uso de almacenamiento seguro de credenciales (<strong>Android Keystore</strong> e <strong>iOS Keychain</strong>) y <em>Certificate Pinning</em> para evitar ataques Man-in-the-Middle.</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Los 4 componentes de Android:</strong> Activity, Service, Broadcast Receiver y Content Provider (registrados en <code>AndroidManifest.xml</code>).</li>
      <li><strong>Requisitos mínimos de una PWA:</strong> Servirse sobre <strong>HTTPS</strong>, disponer de un archivo <strong>Web App Manifest</strong> (<code>manifest.json</code>) y registrar un <strong>Service Worker</strong>.</li>
      <li><strong>AAB vs APK:</strong> Google Play exige actualmente el formato <strong>AAB (Android App Bundle)</strong> para optimizar la descarga por arquitectura y densidad de pantalla de cada dispositivo.</li>
    </ul>`,
    questions: [
      {
        q: "¿Cuál de los siguientes NO es uno de los cuatro componentes fundamentales de una aplicación Android declarados en AndroidManifest.xml?",
        options: ["Activity", "Service", "Content Provider", "ViewController"],
        answer: 3,
        explanation: "Los cuatro componentes de Android son Activity, Service, Broadcast Receiver y Content Provider. ViewController pertenece al framework UIKit de iOS."
      },
      {
        q: "¿Qué elemento técnico permite a una Progressive Web App (PWA) interceptar peticiones de red, gestionar caché y funcionar sin conexión a Internet?",
        options: ["El archivo AndroidManifest.xml", "Un Service Worker", "La etiqueta HTML <canvas>", "Un Content Provider"],
        answer: 1,
        explanation: "El Service Worker es un script que el navegador ejecuta en segundo plano, separado de la página web, permitiendo caché offline, sincronización en segundo plano y notificaciones push."
      },
      {
        q: "En el ciclo de vida de una Activity en Android, ¿qué método se invoca inmediatamente antes de que la actividad comience a interactuar con el usuario en primer plano?",
        options: ["onDestroy()", "onResume()", "onStop()", "onPause()"],
        answer: 1,
        explanation: "Tras onCreate() y onStart(), el sistema llama a onResume() cuando la Activity pasa al primer plano y recibe el foco del usuario."
      }
    ]
  },
  {
    id: "esp-10",
    block: "esp",
    num: 10,
    title: "Arquitectura Cliente/Servidor, Multicapa, Servicios Web y Microservicios",
    epigrafe: "Arquitectura cliente/servidor. Arquitecturas multicapa. Sistemas distribuidos y servicios web. Microservicios.",
    sections: [
      {
        heading: "1. Arquitectura Cliente/Servidor y Multicapa (N-Tier)",
        content: `<ul>
          <li><strong>Modelo Cliente/Servidor:</strong> Reparto de tareas entre proveedores de recursos/servicios (servidores) y demandantes (clientes). Según dónde resida la lógica se distingue entre <em>Cliente ligero (Thin Client)</em> y <em>Cliente pesado (Fat/Rich Client)</em>.</li>
          <li><strong>Arquitectura en 3 Capas (3-Tier):</strong>
            <ol>
              <li><em>Capa de Presentación:</em> Interfaz de usuario (navegador, app móvil).</li>
              <li><em>Capa de Lógica de Negocio (Servidor de Aplicaciones):</em> Procesa reglas, validaciones y flujos de trabajo.</li>
              <li><em>Capa de Datos:</em> Persistencia en SGBD relacionales o NoSQL.</li>
            </ol>
          </li>
          <li><strong>Patrón MVC (Model-View-Controller):</strong> Patrón arquitectónico de presentación que separa los datos/reglas (Modelo), la representación visual (Vista) y la gestión de entrada/eventos (Controlador).</li>
        </ul>`
      },
      {
        heading: "2. Servicios Web: SOAP vs. REST",
        content: `<table class="data-table">
          <thead><tr><th>Característica</th><th>SOAP (Simple Object Access Protocol)</th><th>REST (Representational State Transfer)</th></tr></thead>
          <tbody>
            <tr><td><strong>Naturaleza y Transporte</strong></td><td>Protocolo rígido basado exclusivamente en <strong>XML</strong>. Independiente del transporte (HTTP, SMTP, JMS).</td><td>Estilo arquitectónico sobre <strong>HTTP/HTTPS</strong> que aprovecha sus verbos nativos (<code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>) y códigos de estado (200, 201, 400, 401, 403, 404, 500).</td></tr>
            <tr><td><strong>Contrato y Descubrimiento</strong></td><td>Contrato formal mediante <strong>WSDL</strong> (<em>Web Services Description Language</em>) y registro en directorios <strong>UDDI</strong>.</td><td>No exige contrato obligatorio (se documenta habitualmente con <strong>OpenAPI / Swagger</strong>).</td></tr>
            <tr><td><strong>Formato de Datos</strong></td><td>Únicamente XML (Sobre Envelope: Header + Body).</td><td>Múltiples formatos, predominantemente <strong>JSON</strong> (también XML, texto, binario).</td></tr>
            <tr><td><strong>Seguridad y Estado</strong></td><td>Estándar <strong>WS-Security</strong> (seguridad a nivel de mensaje, ideal para transacciones bancarias o federadas). Puede mantener estado.</td><td>Seguridad a nivel de transporte (HTTPS/TLS) + tokens (<strong>JWT / OAuth 2.0</strong>). Estricto principio <strong>Stateless</strong> (sin estado en el servidor).</td></tr>
          </tbody>
        </table>`
      },
      {
        heading: "3. Sistemas Distribuidos y Arquitectura de Microservicios",
        content: `<ul>
          <li><strong>Teorema CAP (Brewer):</strong> Un sistema distribuido de almacenamiento no puede garantizar simultáneamente más de dos de estas tres propiedades: <strong>Consistencia (C)</strong>, <strong>Disponibilidad (A)</strong> y <strong>Tolerancia a particiones de red (P)</strong>. Como las particiones son inevitables, se elige entre sistemas <strong>CP</strong> o <strong>AP</strong> (consistencia eventual).</li>
          <li><strong>Arquitectura de Microservicios:</strong> Descompone una aplicación en pequeños servicios autónomos organizados por dominios de negocio, desplegables independientemente, cada uno con su propia base de datos (<em>Database per Service</em>) y comunicados mediante APIs ligeras (REST/gRPC) o colas de mensajes asíncronas (RabbitMQ, Apache Kafka).</li>
          <li><strong>Componentes clave en Microservicios:</strong> <strong>API Gateway</strong> (punto único de entrada, enrutamiento, autenticación, rate limiting), <strong>Service Discovery</strong> (Eureka, Consul), <strong>Circuit Breaker</strong> (evita fallos en cascada cuando un servicio cae) y observabilidad distribuida (logs centralizados, métricas y trazas).</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Idempotencia en verbos HTTP REST:</strong> <code>GET</code>, <code>PUT</code> y <code>DELETE</code> son <strong>idempotentes</strong> (ejecutarlos varias veces produce el mismo estado); <code>POST</code> NO es idempotente.</li>
      <li><strong>WSDL vs OpenAPI:</strong> WSDL describe servicios <strong>SOAP</strong>; OpenAPI (Swagger) describe APIs <strong>REST</strong>.</li>
      <li><strong>Patrón Circuit Breaker:</strong> Evita que el fallo de un microservicio agote los hilos y tumbe en cascada a todo el sistema.</li>
    </ul>`,
    questions: [
      {
        q: "¿Qué lenguaje basado en XML se utiliza para describir formalmente la interfaz, operaciones y ubicación de un Servicio Web SOAP?",
        options: ["JSON Schema", "WSDL (Web Services Description Language)", "XSLT", "YAML"],
        answer: 1,
        explanation: "WSDL es el estándar basado en XML que define el contrato técnico de un servicio web SOAP (mensajes, tipos de datos, operaciones y binding de protocolo)."
      },
      {
        q: "En una API RESTful sobre HTTP, ¿cuál de los siguientes métodos HTTP NO es idempotente por definición?",
        options: ["GET", "PUT", "DELETE", "POST"],
        answer: 3,
        explanation: "GET, PUT y DELETE son idempotentes (repetir la misma petición mantiene el mismo estado del recurso), mientras que POST crea un nuevo recurso en cada ejecución."
      },
      {
        q: "¿Qué establece el Teorema CAP en sistemas distribuidos?",
        options: ["Que un sistema distribuido puede garantizar simultáneamente Consistencia, Disponibilidad y Tolerancia a particiones", "Que ante una partición de red (P), un sistema distribuido debe optar entre garantizar Consistencia (C) o Disponibilidad (A)", "Que toda base de datos distribuida debe cumplir ACID estrictamente", "Que el rendimiento escala linealmente con el número de nodos"],
        answer: 1,
        explanation: "El Teorema de Brewer (CAP) demuestra que es imposible garantizar simultáneamente Consistency, Availability y Partition Tolerance en un sistema distribuido."
      }
    ]
  },
  {
    id: "esp-11",
    block: "esp",
    num: 11,
    title: "Plataformas Empresariales: Java EE / Jakarta EE y .NET",
    epigrafe: "Plataformas de desarrollo empresarial: Java EE y .NET.",
    sections: [
      {
        heading: "1. Plataforma Java EE / Jakarta EE",
        content: `<p>Java Enterprise Edition (actualmente gestionada bajo la Fundación Eclipse como <strong>Jakarta EE</strong>) proporciona un conjunto estándar de especificaciones API ejecutadas sobre la <strong>JVM (Java Virtual Machine)</strong> mediante servidores de aplicaciones (WildFly/JBoss, GlassFish, Payara, WebLogic) o contenedores web (Apache Tomcat):</p>
        <ul>
          <li><strong>Capa Web:</strong>
            <ul>
              <li><em>Servlets:</em> Clases Java que procesan peticiones HTTP y generan respuestas dinámicas en el servidor.</li>
              <li><em>JSP (JavaServer Pages) y JSF (Jakarta Server Faces):</em> Tecnologías de vistas web del lado del servidor (JSF basado en componentes).</li>
            </ul>
          </li>
          <li><strong>Capa de Negocio e Inyección de Dependencias:</strong>
            <ul>
              <li><em>CDI (Contexts and Dependency Injection):</em> Estándar de inyección de dependencias y gestión del ciclo de vida de beans.</li>
              <li><em>EJB (Enterprise JavaBeans):</em> Componentes transaccionales del lado del servidor (Session Beans: <em>Stateless</em>, <em>Stateful</em> y <em>Singleton</em>; y <em>Message-Driven Beans</em> para mensajería asíncrona).</li>
            </ul>
          </li>
          <li><strong>Capa de Persistencia e Integración:</strong>
            <ul>
              <li><em>JPA (Jakarta Persistence API):</em> Estándar ORM (<em>Object-Relational Mapping</em>) que mapea clases Java a tablas relacionales (implementaciones: <strong>Hibernate</strong>, EclipseLink).</li>
              <li><em>JMS (Jakarta Messaging):</em> API estándar para comunicación asíncrona mediante colas (punto a punto) y tópicos (publicación/suscripción).</li>
              <li><em>JAX-RS (Jakarta RESTful Web Services):</em> Estándar para crear APIs REST mediante anotaciones (<code>@Path</code>, <code>@GET</code>, <code>@POST</code>).</li>
            </ul>
          </li>
          <li><strong>Ecosistema Spring / Spring Boot:</strong> Framework de facto en el sector empresarial Java (muy usado en la Administración Pública) que simplifica la configuración mediante inversión de control (IoC), Spring MVC, Spring Data JPA y Spring Security.</li>
        </ul>`
      },
      {
        heading: "2. Plataforma Microsoft .NET",
        content: `<p>La plataforma moderna de Microsoft está unificada bajo <strong>.NET (antes .NET Core)</strong>, que es <strong>multiplataforma y de código abierto</strong> (funciona en Windows, Linux y macOS), sucediendo al antiguo .NET Framework exclusivo de Windows:</p>
        <ul>
          <li><strong>CLR (Common Language Runtime):</strong> Máquina virtual de ejecución de .NET que gestiona la memoria automáticamente (<em>Garbage Collector</em>), seguridad de tipos, manejo de excepciones y compilación <strong>JIT</strong> (<em>Just-In-Time</em>) desde el código intermedio <strong>CIL / MSIL</strong> a código nativo.</li>
          <li><strong>CTS (Common Type System) y CLS (Common Language Specification):</strong> Garantizan la interoperabilidad entre los distintos lenguajes de la plataforma (<strong>C#, F#, Visual Basic .NET</strong>).</li>
          <li><strong>ASP.NET Core:</strong> Framework unificado de alto rendimiento para desarrollar aplicaciones web MVC, páginas Razor, Blazor (web interactiva con C# en cliente mediante WebAssembly) y APIs REST.</li>
          <li><strong>Entity Framework Core (EF Core):</strong> Framework ORM oficial de .NET para acceso a bases de datos relacionales mediante LINQ (<em>Language Integrated Query</em>).</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Equivalencias directas Java EE vs .NET:</strong> JVM ↔ CLR; Bytecode ↔ CIL/MSIL; JPA (Hibernate) ↔ Entity Framework; Servlets/Spring MVC ↔ ASP.NET Core; JAR/WAR ↔ Ensamblados (DLL/EXE).</li>
      <li><strong>Diferencia .NET Framework vs .NET (Core):</strong> .NET Framework solo funciona en Windows; .NET (5/6/7/8+) es multiplataforma (Linux, Windows, macOS) y open source.</li>
    </ul>`,
    questions: [
      {
        q: "¿Qué especificación estándar de Java EE / Jakarta EE define el mapeo objeto-relacional (ORM) implementado por herramientas como Hibernate?",
        options: ["JMS (Jakarta Messaging)", "JPA (Jakarta Persistence API)", "JTA (Jakarta Transactions)", "JNDI"],
        answer: 1,
        explanation: "JPA es la API estándar de persistencia y mapeo objeto-relacional en Java empresarial, siendo Hibernate su implementación más extendida."
      },
      {
        q: "En la arquitectura de la plataforma .NET de Microsoft, ¿qué componente se encarga de ejecutar el código intermedio (CIL), gestionar la memoria mediante recolección de basura y compilar JIT a código nativo?",
        options: ["ASP.NET Core", "CLR (Common Language Runtime)", "Entity Framework", "NuGet"],
        answer: 1,
        explanation: "El CLR (Common Language Runtime) es el entorno de ejecución (máquina virtual) de .NET equivalente a la JVM en Java."
      },
      {
        q: "En Java EE / Jakarta EE, ¿qué tipo de Enterprise JavaBean (EJB) no mantiene estado conversacional con un cliente concreto entre llamadas consecutivas, permitiendo reutilizar instancias de un pool?",
        options: ["Stateful Session Bean", "Stateless Session Bean", "Entity Bean", "Message-Driven Bean"],
        answer: 1,
        explanation: "Los Stateless Session Beans no conservan estado de sesión por cliente, lo que los hace altamente escalables mediante pools de instancias."
      }
    ]
  },
  {
    id: "esp-12",
    block: "esp",
    num: 12,
    title: "Accesibilidad Web, Usabilidad y Experiencia de Usuario (UX)",
    epigrafe: "Accesibilidad web y usabilidad. Estándares y normativa.",
    sections: [
      {
        heading: "1. Accesibilidad Web: Principios WCAG 2.1 (P.O.U.R.)",
        content: `<p>La accesibilidad web garantiza que las personas con discapacidad (visual, auditiva, motora, cognitiva) puedan percibir, comprender, navegar e interactuar con la web. El estándar internacional de referencia son las pautas <strong>WCAG 2.1 / 2.2 del W3C (WAI)</strong>, estructuradas en <strong>4 principios</strong> y <strong>3 niveles de conformidad (A, AA, AAA)</strong>:</p>
        <ol>
          <li><strong>Perceptible:</strong> La información y los componentes de la interfaz deben presentarse de forma que los usuarios puedan percibirlos (ej. texto alternativo <code>alt</code> en imágenes, subtítulos y audiodescripción en multimedia, contraste mínimo de color <strong>4.5:1</strong> para texto normal en nivel AA).</li>
          <li><strong>Operable:</strong> Los componentes de la interfaz y la navegación deben ser manejables (ej. toda la funcionalidad accesible mediante <strong>teclado</strong> sin trampas de foco, tiempo suficiente para leer/interactuar, evitar destellos que provoquen convulsiones, navegación clara).</li>
          <li><strong>Comprensible:</strong> La información y el manejo de la interfaz deben ser entendibles (ej. atributo <code>lang</code> declarado en HTML, navegación predecible, ayuda y prevención/corrección de errores en formularios con etiquetas <code>&lt;label&gt;</code> asociadas).</li>
          <li><strong>Robusto:</strong> El contenido debe ser suficientemente robusto para ser interpretado de forma fiable por una amplia variedad de agentes de usuario, incluidas las <strong>tecnologías de apoyo</strong> (lectores de pantalla como NVDA, JAWS o VoiceOver), usando HTML válido y atributos <strong>WAI-ARIA</strong> (<code>role</code>, <code>aria-label</code>, <code>aria-live</code>).</li>
        </ol>`
      },
      {
        heading: "2. Normativa Española y Europea de Accesibilidad en el Sector Público",
        content: `<ul>
          <li><strong>Directiva (UE) 2016/2102:</strong> Sobre la accesibilidad de los sitios web y aplicaciones para dispositivos móviles de los organismos del sector público.</li>
          <li><strong>Real Decreto 1112/2018, de 7 de septiembre:</strong> Transpone la Directiva europea al ordenamiento español. Obliga a todos los sitios web y apps móviles de las Administraciones Públicas a cumplir el nivel de conformidad <strong>AA de las WCAG 2.1</strong> (recogido en la norma europea <strong>EN 301 549</strong>).</li>
          <li><strong>Obligaciones clave del RD 1112/2018:</strong>
            <ul>
              <li>Publicar una <strong>Declaración de Accesibilidad</strong> detallada y revisarla anualmente.</li>
              <li>Ofrecer un <strong>mecanismo de comunicación</strong> para que los ciudadanos notifiquen incumplimientos o soliciten información accesible (plazo de respuesta: <strong>20 días hábiles</strong>).</li>
              <li>Contar con una Unidad Responsable de Accesibilidad (URA) en cada Administración.</li>
            </ul>
          </li>
        </ul>`
      },
      {
        heading: "3. Usabilidad, Diseño Centrado en el Usuario y Heurísticas de Nielsen",
        content: `<p>Según la norma <strong>ISO 9241-11</strong>, la <strong>usabilidad</strong> es el grado en que un producto puede ser usado por determinados usuarios para conseguir objetivos específicos con <strong>eficacia, eficiencia y satisfacción</strong> en un contexto de uso especificado.</p>
        <ul>
          <li><strong>Las 10 Heurísticas de Usabilidad de Jakob Nielsen:</strong> 1) Visibilidad del estado del sistema; 2) Relación entre el sistema y el mundo real; 3) Control y libertad del usuario (deshacer/rehacer); 4) Consistencia y estándares; 5) Prevención de errores; 6) Reconocer antes que recordar; 7) Flexibilidad y eficiencia de uso (atajos); 8) Diseño estético y minimalista; 9) Ayudar a reconocer, diagnosticar y recuperarse de errores; 10) Ayuda y documentación.</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Norma obligatoria para webs de la JCCM:</strong> <strong>Real Decreto 1112/2018</strong>, que exige cumplir el nivel <strong>AA de WCAG 2.1</strong> (norma UNE-EN 301 549).</li>
      <li><strong>Los 4 principios WCAG (acrónimo POUR):</strong> Perceptible, Operable, Comprensible y Robusto.</li>
      <li><strong>Los 3 pilares de la usabilidad (ISO 9241-11):</strong> Eficacia, Eficiencia y Satisfacción.</li>
    </ul>`,
    questions: [
      {
        q: "¿Qué nivel de conformidad de las pautas WCAG 2.1 exige el Real Decreto 1112/2018 para los sitios web y aplicaciones móviles del sector público en España?",
        options: ["Nivel A", "Nivel AA", "Nivel AAA", "Nivel B+"],
        answer: 1,
        explanation: "El RD 1112/2018 (mediante la norma EN 301 549) exige el cumplimiento del nivel AA de las pautas WCAG 2.1 a todas las Administraciones Públicas."
      },
      {
        q: "¿Cuáles son los cuatro principios fundamentales sobre los que se estructuran las pautas de accesibilidad WCAG 2.1?",
        options: ["Eficacia, Eficiencia, Satisfacción y Seguridad", "Perceptible, Operable, Comprensible y Robusto", "Visible, Audible, Navegable y Rápido", "Semántico, Responsivo, Compatible y Abierto"],
        answer: 1,
        explanation: "Las pautas WCAG 2.1 se organizan en torno a cuatro principios: Perceptible, Operable, Comprensible y Robusto (POUR)."
      },
      {
        q: "Según la norma ISO 9241-11, ¿qué tres dimensiones definen la usabilidad de un sistema interactivo?",
        options: ["Velocidad, estética y coste", "Eficacia, eficiencia y satisfacción", "Accesibilidad, portabilidad y seguridad", "Disponibilidad, integridad y confidencialidad"],
        answer: 1,
        explanation: "La norma ISO 9241-11 define la usabilidad como el grado en que un sistema puede ser usado por usuarios determinados para lograr objetivos con eficacia, eficiencia y satisfacción."
      }
    ]
  },
  {
    id: "esp-13",
    block: "esp",
    num: 13,
    title: "Ingeniería del Software, Metodologías Ágiles, DevOps y Métrica v3",
    epigrafe: "Metodologías de desarrollo. Enfoques tradicionales y ágiles. DevOps. Pruebas de software.",
    sections: [
      {
        heading: "1. Modelos Tradicionales y Métrica v3",
        content: `<ul>
          <li><strong>Modelo en Cascada (Waterfall):</strong> Fases secuenciales rígidas (Análisis → Diseño → Codificación → Pruebas → Mantenimiento). Poco flexible ante cambios tardíos de requisitos.</li>
          <li><strong>Modelo en Espiral (Barry Boehm):</strong> Iterativo orientado al análisis de riesgos en cada ciclo.</li>
          <li><strong>Métrica v3:</strong> Metodología de planificación, desarrollo y mantenimiento de sistemas de información de las Administraciones Públicas españolas. Estructura en <strong>5 procesos principales</strong>:
            <ol>
              <li>Planificación de Sistemas de Información (<strong>PSI</strong>).</li>
              <li>Estudio de Viabilidad del Sistema (<strong>EVS</strong>).</li>
              <li>Análisis del Sistema de Información (<strong>ASI</strong>).</li>
              <li>Diseño del Sistema de Información (<strong>DSI</strong>).</li>
              <li>Construcción del Sistema de Información (<strong>CSI</strong>), Implantación y Aceptación (<strong>IAS</strong>) y Mantenimiento (<strong>MSI</strong>).</li>
            </ol>
            Incluye 4 interfaces transversales: Gestión de Proyectos (GP), Seguridad (SEG), Aseguramiento de la Calidad (CAL) y Gestión de la Configuración (GC).
          </li>
        </ul>`
      },
      {
        heading: "2. Metodologías Ágiles: Manifiesto Ágil, Scrum y Kanban",
        content: `<p>El <strong>Manifiesto Ágil (2001)</strong> prioriza: <em>Individuos e interacciones</em> sobre procesos y herramientas; <em>Software funcionando</em> sobre documentación extensiva; <em>Colaboración con el cliente</em> sobre negociación contractual; y <em>Respuesta ante el cambio</em> sobre seguir un plan.</p>
        <ul>
          <li><strong>Scrum:</strong> Marco ágil iterativo e incremental basado en ciclos cortos llamados <strong>Sprints</strong> (duración fija de <strong>1 a 4 semanas</strong>):
            <ul>
              <li><em>3 Roles (Scrum Team):</em> <strong>Product Owner</strong> (maximiza el valor del producto y gestiona el <em>Product Backlog</em>), <strong>Scrum Master</strong> (facilita el proceso, elimina impedimentos y vela por Scrum) y <strong>Developers</strong> (equipo autoorganizado que construye el incremento).</li>
              <li><em>5 Eventos:</em> El propio <strong>Sprint</strong>, <strong>Sprint Planning</strong> (planificación), <strong>Daily Scrum</strong> (reunión diaria de máx. <strong>15 minutos</strong> de los developers), <strong>Sprint Review</strong> (revisión del incremento con stakeholders) y <strong>Sprint Retrospective</strong> (mejora interna del equipo).</li>
              <li><em>3 Artefactos y sus compromisos:</em> <strong>Product Backlog</strong> (compromiso: <em>Product Goal</em>), <strong>Sprint Backlog</strong> (compromiso: <em>Sprint Goal</em>) e <strong>Incremento</strong> (compromiso: <em>Definition of Done - DoD</em>).</li>
            </ul>
          </li>
          <li><strong>Kanban:</strong> Método visual basado en flujo continuo mediante un tablero de columnas (<em>To Do, Doing, Done</em>), limitación del trabajo en curso (<strong>WIP - Work In Progress</strong>) y optimización del <em>Lead Time</em> y <em>Cycle Time</em> sin iteraciones obligatorias.</li>
        </ul>`
      },
      {
        heading: "3. Cultura DevOps, CI/CD y Pruebas de Software",
        content: `<ul>
          <li><strong>DevOps y CI/CD:</strong> Integra desarrollo (Dev) y operaciones (Ops) automatizando el ciclo de entrega: <strong>CI (Integración Continua)</strong> (fusión frecuente de código con compilación y tests automatizados), <strong>CD (Entrega Continua)</strong> (el código siempre está listo para desplegarse) y <strong>Despliegue Continuo</strong> (puesta en producción automática tras superar las pruebas).</li>
          <li><strong>Niveles de Pruebas de Software:</strong>
            <ol>
              <li><em>Pruebas Unitarias:</em> Verifican componentes o funciones aisladas (JUnit, PyTest, Jest).</li>
              <li><em>Pruebas de Integración:</em> Verifican la comunicación entre módulos o servicios.</li>
              <li><em>Pruebas de Sistema:</em> Evalúan el sistema completo integrado (funcionales, rendimiento, carga, estrés, seguridad).</li>
              <li><em>Pruebas de Aceptación (UAT):</em> Validan que el sistema cumple los requisitos del usuario/cliente antes del paso a producción.</li>
              <li><em>Pruebas de Regresión:</em> Comprueban que los nuevos cambios no han roto funcionalidades previas.</li>
            </ol>
          </li>
          <li><strong>Caja Blanca vs. Caja Negra:</strong> <em>Caja blanca</em> (estructural) conoce el código interno y mide cobertura de sentencias, ramas y caminos; <em>Caja negra</em> (funcional) prueba entradas y salidas sin ver el código (partición de equivalencia y análisis de valores límite).</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Scrum (números exactos):</strong> 3 roles, 5 eventos, 3 artefactos; Sprint de 1 a 4 semanas; Daily Scrum máximo <strong>15 minutos</strong>.</li>
      <li><strong>Caja Negra vs Caja Blanca:</strong> Valores límite y clases de equivalencia = <strong>Caja negra</strong>; cobertura de caminos/ramas = <strong>Caja blanca</strong>.</li>
      <li><strong>Kanban:</strong> Su regla central es limitar el <strong>WIP (Work In Progress)</strong> para evitar cuellos de botella.</li>
    </ul>`,
    questions: [
      {
        q: "En el marco de trabajo ágil Scrum, ¿cuál es la duración máxima recomendada para la reunión diaria (Daily Scrum)?",
        options: ["15 minutos", "30 minutos", "45 minutos", "1 hora"],
        answer: 0,
        explanation: "La Daily Scrum es un evento con un bloque de tiempo (timebox) fijo de 15 minutos para que los Developers inspeccionen su progreso hacia el Sprint Goal y adapten su plan diario."
      },
      {
        q: "¿Qué técnica de diseño de pruebas de software de 'caja negra' consiste en probar los valores justo en los extremos y adyacentes a los rangos de entrada válidos e inválidos?",
        options: ["Cobertura de caminos básicos", "Análisis de valores límite", "Pruebas de mutación", "Análisis estático de código"],
        answer: 1,
        explanation: "El análisis de valores límite complementa a las particiones de equivalencia centrándose en los bordes de los rangos de entrada, donde estadísticamente se concentran más defectos."
      },
      {
        q: "En Métrica v3, ¿cuáles son las cuatro interfaces transversales que acompañan a los procesos principales de desarrollo?",
        options: ["Gestión de Proyectos, Seguridad, Aseguramiento de la Calidad y Gestión de la Configuración", "Análisis, Diseño, Construcción y Mantenimiento", "Planificación, Viabilidad, Pruebas y Despliegue", "Redes, Sistemas, Bases de Datos y Soporte"],
        answer: 0,
        explanation: "Métrica v3 define cuatro interfaces transversales: Gestión de Proyectos (GP), Seguridad (SEG), Aseguramiento de la Calidad (CAL) y Gestión de la Configuración (GC)."
      }
    ]
  },
  {
    id: "esp-14",
    block: "esp",
    num: 14,
    title: "Herramientas CASE, Entornos de Desarrollo y Control de Versiones (Git)",
    epigrafe: "Herramientas de ayuda al desarrollo: herramientas CASE, entornos integrados de desarrollo y control de versiones.",
    sections: [
      {
        heading: "1. Herramientas CASE (Computer-Aided Software Engineering)",
        content: `<p>Aplicaciones destinadas a automatizar y asistir las distintas fases del ciclo de vida del software en torno a un <strong>repositorio central de metadatos</strong>:</p>
        <ul>
          <li><strong>Upper CASE (U-CASE):</strong> Orientadas a las fases iniciales de planificación estratégica, análisis de requisitos y diseño (diagramas UML, modelado E-R, prototipado; ej. Enterprise Architect, Visual Paradigm).</li>
          <li><strong>Lower CASE (L-CASE):</strong> Orientadas a las fases finales de generación automática de código, compilación, depuración, pruebas e ingeniería inversa (ej. generadores de código, herramientas de testing).</li>
          <li><strong>Integrated CASE (I-CASE):</strong> Cubren de forma integrada todo el ciclo de vida del software desde el análisis hasta el mantenimiento y control de versiones.</li>
        </ul>`
      },
      {
        heading: "2. Entornos Integrados de Desarrollo (IDE) y Herramientas de Construcción",
        content: `<ul>
          <li><strong>Componentes de un IDE:</strong> Editor de código con resaltado de sintaxis y autocompletado inteligente (LSP - <em>Language Server Protocol</em>), compilador/intérprete integrado, depurador paso a paso (<em>debugger</em> con breakpoints e inspección de variables), refactorización automatizada e integración con control de versiones. Ejemplos: Visual Studio Code, IntelliJ IDEA, Eclipse, Visual Studio.</li>
          <li><strong>Automatización de construcción (Build Tools) y Gestión de Dependencias:</strong>
            <ul>
              <li><em>Java:</em> <strong>Apache Maven</strong> (declarativo basado en XML <code>pom.xml</code> y ciclo de vida estándar) y <strong>Gradle</strong> (basado en Groovy/Kotlin DSL, compilación incremental).</li>
              <li><em>JavaScript/TypeScript:</em> npm, yarn, pnpm.</li>
              <li><em>.NET:</em> MSBuild / NuGet.</li>
              <li><em>Python:</em> pip, Poetry.</li>
            </ul>
          </li>
          <li><strong>Calidad estática de código:</strong> Herramientas de análisis estático y deuda técnica como <strong>SonarQube</strong> (detecta bugs, vulnerabilidades y <em>code smells</em> sin ejecutar el programa).</li>
        </ul>`
      },
      {
        heading: "3. Sistemas de Control de Versiones: Centralizados vs. Distribuidos (Git)",
        content: `<ul>
          <li><strong>Sistemas Centralizados (CVCS — Subversion/SVN, CVS):</strong> Existe un único repositorio central en el servidor; los desarrolladores descargan copias de trabajo (<em>checkout</em>) y necesitan conexión al servidor para confirmar cambios (<em>commit</em>) o ver el historial.</li>
          <li><strong>Sistemas Distribuidos (DVCS — Git, Mercurial):</strong> Cada desarrollador clona una copia completa del repositorio, incluyendo todo su historial de commits y ramas. Las operaciones locales (<code>commit</code>, <code>branch</code>, <code>log</code>, <code>diff</code>) son instantáneas y funcionan sin conexión.</li>
          <li><strong>Arquitectura de 3 áreas y comandos clave en Git:</strong>
            <ol>
              <li><em>Working Directory (Directorio de trabajo):</em> Archivos locales editados.</li>
              <li><em>Staging Area / Index (Área de preparación):</em> Cambios seleccionados mediante <code>git add</code> listos para la siguiente instantánea.</li>
              <li><em>Local Repository (Repositorio local <code>.git</code>):</em> Instantáneas confirmadas de forma inmutable con hash SHA-1/SHA-256 mediante <code>git commit</code>.</li>
            </ol>
          </li>
          <li><strong>Flujo con repositorios remotos:</strong> <code>git clone</code> (clonar), <code>git fetch</code> (descargar cambios remotos sin fusionar), <code>git pull</code> (<code>fetch</code> + <code>merge</code>), <code>git push</code> (subir commits locales al remoto).</li>
          <li><strong>Merge vs. Rebase:</strong> <code>git merge</code> integra dos ramas creando un <em>commit de fusión</em> y preservando el historial exacto; <code>git rebase</code> reaplica los commits de una rama encima de otra generando un historial lineal más limpio (nunca debe hacerse rebase sobre ramas públicas compartidas).</li>
        </ul>`
      }
    ],
    examTips: `<ul>
      <li><strong>Upper CASE vs Lower CASE:</strong> Upper = Análisis y Diseño; Lower = Codificación, Pruebas e Ingeniería Inversa; I-CASE = Todo el ciclo.</li>
      <li><strong>Git fetch vs Git pull:</strong> <code>git fetch</code> descarga los metadatos y commits del remoto pero no modifica tu rama de trabajo; <code>git pull</code> hace <code>fetch</code> seguido de <code>merge</code> (o <code>rebase</code>).</li>
      <li><strong>Maven pom.xml:</strong> Archivo descriptor de proyecto en Apache Maven (<em>Project Object Model</em>).</li>
    </ul>`,
    questions: [
      {
        q: "¿Qué tipo de herramientas CASE están orientadas específicamente a asistir en las fases iniciales de planificación, análisis de requisitos y diseño del sistema?",
        options: ["Lower CASE (L-CASE)", "Upper CASE (U-CASE)", "Reverse CASE", "Runtime CASE"],
        answer: 1,
        explanation: "Las herramientas Upper CASE (U-CASE) cubren las primeras etapas del ciclo de vida (planificación, análisis y diseño), mientras que las Lower CASE se centran en generación de código y pruebas."
      },
      {
        q: "En el sistema de control de versiones Git, ¿qué comando descarga los últimos cambios desde el repositorio remoto a las ramas de seguimiento local SIN fusionarlos automáticamente con tu rama de trabajo actual?",
        options: ["git pull", "git fetch", "git push", "git commit"],
        answer: 1,
        explanation: "git fetch actualiza las referencias remotas locales (como origin/main) sin alterar el directorio de trabajo actual, a diferencia de git pull que ejecuta fetch + merge."
      },
      {
        q: "¿Cuál es la principal diferencia arquitectónica entre Subversion (SVN) y Git?",
        options: ["SVN es un sistema distribuido y Git es centralizado", "SVN es un sistema centralizado con un único repositorio maestro y Git es un sistema distribuido donde cada clon contiene el historial completo", "Git no permite crear ramas ni etiquetas", "SVN solo funciona en Linux y Git solo en Windows"],
        answer: 1,
        explanation: "Git es un sistema de control de versiones distribuido (DVCS): cada copia local es un repositorio completo con historial y capacidad de realizar commits sin conexión al servidor."
      }
    ]
  }
];
