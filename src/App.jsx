import { useState, useEffect, useCallback } from "react";

const INITIAL_DATA = {
  months: [
    {
      id: "m1", num: 1, title: "Fundamentos de Eletrônica para RE", color: "#34d399",
      goal: "Montar bancada, revisar eletrônica digital com foco em debug, dominar instrumentação.",
      weeks: [
        { id: "w1-1", title: "Bancada e Instrumentação Básica", hours: 15, tasks: [
          { id: "t1", text: "Montar bancada mínima (solda T12, multímetro, fonte, lupa, ESD)", done: false },
          { id: "t2", text: "Revisão: leitura de esquemáticos e identificação de CIs", done: false },
          { id: "t3", text: "Curso Ben Eater — Digital Electronics (YouTube)", done: false },
        ]},
        { id: "w1-2", title: "Osciloscópio, Sinais e Debug", hours: 15, tasks: [
          { id: "t4", text: "Osciloscópio Rigol DS1054Z — trigger, medição, decodificação", done: false },
          { id: "t5", text: "Prática de solda SMD (kit de prática 0805/0603/TQFP)", done: false },
          { id: "t6", text: "Diagnóstico de falhas em PCB (Louis Rossmann YouTube)", done: false },
        ]},
      ],
      project: {
        id: "p1", title: "Autópsia de Placa Eletrônica",
        description: "Documente completamente a eletrônica de um equipamento médico descartado.",
        steps: [
          { id: "ps1", text: "Fotografar placa por ambos os lados em alta resolução", done: false },
          { id: "ps2", text: "Identificar todos os CIs — markings + datasheets", done: false },
          { id: "ps3", text: "Mapear interfaces de debug (JTAG, SWD, UART)", done: false },
          { id: "ps4", text: "Medir tensões em reguladores com placa energizada", done: false },
          { id: "ps5", text: "Criar diagrama de blocos funcional + relatório", done: false },
        ],
        deliverable: "Relatório técnico + diagrama de blocos + fotos anotadas", done: false,
      },
    },
    {
      id: "m2", num: 2, title: "Comunicação Serial & Interfaces", color: "#34d399",
      goal: "Dominar RS-232, SPI, I²C, UART. Interceptar comunicação entre módulos.",
      weeks: [
        { id: "w2-1", title: "UART/RS-232 — A porta de entrada", hours: 16, tasks: [
          { id: "t7", text: "Teoria: UART, baud rate, paridade, stop bits", done: false },
          { id: "t8", text: "Prática: FTDI FT232RL → console serial de dispositivos", done: false },
          { id: "t9", text: "Python pyserial — scripts de automação serial", done: false },
        ]},
        { id: "w2-2", title: "SPI, I²C e Analisador Lógico", hours: 14, tasks: [
          { id: "t10", text: "Saleae clone + PulseView/Sigrok — captura e decode", done: false },
          { id: "t11", text: "CH341A + SOIC8 clip — leitura de Flash SPI (flashrom)", done: false },
        ]},
      ],
      project: {
        id: "p2", title: "Sniffer Serial de Equipamento Médico",
        description: "Intercepte comunicação serial de equipamento real e documente o protocolo.",
        steps: [
          { id: "ps6", text: "Identificar porta serial do equipamento (DB9, RJ45, header)", done: false },
          { id: "ps7", text: "Descobrir baud rate, bits, paridade", done: false },
          { id: "ps8", text: "Capturar tráfego com pyserial (hex + timestamp)", done: false },
          { id: "ps9", text: "Correlacionar ações no equipamento com pacotes", done: false },
          { id: "ps10", text: "Documentar protocolo: header, payload, checksum", done: false },
        ],
        deliverable: "Documentação do protocolo + script Python de captura", done: false,
      },
    },
    {
      id: "m3", num: 3, title: "Redes, DICOM & HL7 na Prática", color: "#38bdf8",
      goal: "Configurar ambiente DICOM/HL7 completo, capturar tráfego, entender cada campo.",
      weeks: [
        { id: "w3-1", title: "DICOM — Do pacote de rede ao pixel", hours: 24, tasks: [
          { id: "t12", text: "Instalar Orthanc (PACS server) + configurar AE Titles", done: false },
          { id: "t13", text: "DCMTK — echoscu, storescu, findscu na prática", done: false },
          { id: "t14", text: "Wireshark com filtro DICOM — dissecar tráfego", done: false },
          { id: "t15", text: "pydicom — ler e manipular tags DICOM", done: false },
          { id: "t16", text: "pynetdicom — criar SCP/SCU em Python", done: false },
        ]},
        { id: "w3-2", title: "HL7 v2 + FHIR R4", hours: 16, tasks: [
          { id: "t17", text: "HL7 v2: estrutura de mensagens (MSH, PID, OBX), MLLP", done: false },
          { id: "t18", text: "Mirth Connect — motor de integração HL7 open source", done: false },
          { id: "t19", text: "FHIR R4 — Resources, REST API, SMART on FHIR", done: false },
        ]},
      ],
      project: {
        id: "p3", title: "DICOM Proxy Logger",
        description: "Proxy DICOM em Python entre equipamento simulado e PACS, logando tudo.",
        steps: [
          { id: "ps11", text: "Montar topologia: DCMTK → Proxy → Orthanc", done: false },
          { id: "ps12", text: "Implementar SCP+SCU com pynetdicom", done: false },
          { id: "ps13", text: "Logar: AE Titles, SOP Classes, latência, tamanho", done: false },
          { id: "ps14", text: "Dashboard web com dados em tempo real (WebSocket)", done: false },
        ],
        deliverable: "Proxy DICOM funcional + dashboard — MedBridge v0.1", done: false,
      },
    },
    {
      id: "m4", num: 5, title: "Firmware Extraction & Engenharia Reversa", color: "#fbbf24",
      goal: "Extrair firmware de equipamentos reais, analisar com Ghidra, entender bootloaders.",
      weeks: [
        { id: "w4-1", title: "Extração e Análise de Firmware", hours: 40, tasks: [
          { id: "t20", text: "Dump via SPI Flash (CH341A), JTAG (OpenOCD), UART boot", done: false },
          { id: "t21", text: "binwalk — análise de entropia, extração de filesystems", done: false },
          { id: "t22", text: "Ghidra — import, auto analysis, navegação, cross-refs", done: false },
          { id: "t23", text: "strings + grep — buscar refs DICOM, serial, config", done: false },
          { id: "t24", text: "QEMU — emulação de firmware ARM + GDB debug", done: false },
        ]},
      ],
      project: {
        id: "p4", title: "Firmware RE de Equipamento Médico Real",
        description: "Extraia e analise firmware de equipamento descontinuado. Encontre config e protocolo.",
        steps: [
          { id: "ps15", text: "Escolher alvo: monitor, oxímetro ou bomba EOL", done: false },
          { id: "ps16", text: "Localizar chip de firmware e fazer dump (2x + MD5)", done: false },
          { id: "ps17", text: "Extrair e analisar com binwalk + Ghidra", done: false },
          { id: "ps18", text: "Mapear protocolo de comunicação a partir do código", done: false },
          { id: "ps19", text: "Escrever parser/emulador em Python", done: false },
        ],
        deliverable: "Relatório de RE + parser Python do protocolo", done: false,
      },
    },
    {
      id: "m5", num: 7, title: "Software RE & Virtualização", color: "#fb7185",
      goal: "RE de software Windows de equipamentos, P2V de workstations legadas.",
      weeks: [
        { id: "w5-1", title: "RE de Software Windows + P2V", hours: 35, tasks: [
          { id: "t25", text: "Análise .NET (dnSpy/ILSpy), Delphi (IDR), C++ (Ghidra)", done: false },
          { id: "t26", text: "Process Monitor + API Monitor — runtime analysis", done: false },
          { id: "t27", text: "P2V: Clonezilla → QEMU/KVM → USB passthrough", done: false },
          { id: "t28", text: "Segurança: iptables, snapshots, monitoramento", done: false },
        ]},
      ],
      project: {
        id: "p5", title: "P2V de Workstation Médica",
        description: "Virtualize workstation WinXP/7 de equipamento EOL funcionando em VM.",
        steps: [
          { id: "ps20", text: "Clonar disco com Clonezilla (bit-a-bit)", done: false },
          { id: "ps21", text: "Converter para VM (qemu-img convert)", done: false },
          { id: "ps22", text: "Analisar dependências de hardware (Process Monitor)", done: false },
          { id: "ps23", text: "Configurar USB passthrough + rede isolada", done: false },
          { id: "ps24", text: "Testar comunicação DICOM da VM com Orthanc", done: false },
        ],
        deliverable: "VM funcional + script de deploy + doc de segurança", done: false,
      },
    },
    {
      id: "m6", num: 9, title: "Hardware Customizado & Gateway IoMT", color: "#a78bfa",
      goal: "Projetar PCB, construir gateway ESP32, backend Node.js, dashboard React.",
      weeks: [
        { id: "w6-1", title: "Do protótipo à PCB fabricada", hours: 50, tasks: [
          { id: "t29", text: "KiCad — esquemático → layout → Gerber → JLCPCB", done: false },
          { id: "t30", text: "ESP32 firmware: serial read → parse → MQTT publish", done: false },
          { id: "t31", text: "Backend Node.js: MQTT → transformação → FHIR API", done: false },
          { id: "t32", text: "Dashboard React: dados em tempo real + alertas", done: false },
          { id: "t33", text: "Teste end-to-end: equipamento → gateway → dashboard", done: false },
        ]},
      ],
      project: {
        id: "p6", title: "MedBridge Gateway — Hardware + Software",
        description: "Gateway IoMT completo: PCB + ESP32 + backend + dashboard.",
        steps: [
          { id: "ps25", text: "Prototipar em breadboard: ESP32 + MAX232", done: false },
          { id: "ps26", text: "Desenvolver firmware (leitura + parsing + MQTT)", done: false },
          { id: "ps27", text: "Projetar PCB no KiCad e enviar para JLCPCB", done: false },
          { id: "ps28", text: "Backend Node.js + FHIR API", done: false },
          { id: "ps29", text: "Dashboard React unificado", done: false },
          { id: "ps30", text: "Case 3D (opcional) para enclosure profissional", done: false },
        ],
        deliverable: "MedBridge Gateway v1.0 — produto físico funcional", done: false,
      },
    },
    {
      id: "m7", num: 11, title: "Integração Final & Lançamento", color: "#34d399",
      goal: "Unir todos os módulos, piloto hospitalar, primeiro cliente pagante.",
      weeks: [
        { id: "w7-1", title: "Produto → Mercado", hours: 40, tasks: [
          { id: "t34", text: "Integrar todos os módulos (Proxy + Gateway + P2V)", done: false },
          { id: "t35", text: "Piloto em hospital — 2-3 equipamentos por 30 dias", done: false },
          { id: "t36", text: "Material comercial: landing page, pitch deck, one-pager", done: false },
          { id: "t37", text: "Calculadora de ROI para hospitais", done: false },
          { id: "t38", text: "Fechar primeiro contrato 🎯", done: false },
        ]},
      ],
      project: {
        id: "p7", title: "MedBridge MVP — Piloto Hospitalar",
        description: "Deploy real em hospital. Dashboard funcionando. Primeiro cliente pagante.",
        steps: [
          { id: "ps31", text: "Selecionar hospital piloto e equipamentos-alvo", done: false },
          { id: "ps32", text: "Instalar gateways + proxy DICOM no ambiente real", done: false },
          { id: "ps33", text: "Monitorar 30 dias — coletar métricas", done: false },
          { id: "ps34", text: "Apresentar resultados para diretoria técnica", done: false },
          { id: "ps35", text: "Fechar contrato 💰", done: false },
        ],
        deliverable: "Empresa funcionando — MedBridge com primeiro cliente", done: false,
      },
    },
  ],
  notes: [],
  studyLog: [],
};

const STORAGE_KEY = "medbridge-tracker-v2";

// ═══ localStorage helpers ═══
function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("Save error:", e);
  }
}

function mergeWithInitial(saved) {
  if (!saved) return INITIAL_DATA;
  const merged = { ...INITIAL_DATA, ...saved };
  merged.months = INITIAL_DATA.months.map((im, idx) => {
    const sm = saved.months?.[idx];
    if (!sm) return im;
    return {
      ...im,
      weeks: im.weeks.map((iw, wi) => {
        const sw = sm.weeks?.[wi];
        if (!sw) return iw;
        return {
          ...iw,
          tasks: iw.tasks.map((it, ti) => ({
            ...it,
            done: sw.tasks?.[ti]?.done ?? false,
          })),
        };
      }),
      project: {
        ...im.project,
        done: sm.project?.done ?? false,
        steps: im.project.steps.map((is, si) => ({
          ...is,
          done: sm.project?.steps?.[si]?.done ?? false,
        })),
      },
    };
  });
  merged.notes = saved.notes || [];
  merged.studyLog = saved.studyLog || [];
  return merged;
}

// ═══ COMPONENTS ═══

function TaskItem({ task, color, onClick, isStep, stepNum }) {
  return (
    <div onClick={onClick} style={{
      display: "flex", alignItems: "flex-start", gap: 10, padding: "10px 12px",
      background: task.done ? "#0d1210" : "#141720",
      border: `1px solid ${task.done ? "#1a2a20" : "#1e2230"}`,
      borderRadius: 8, marginBottom: 6, cursor: "pointer", transition: "all 0.15s",
    }}>
      <div style={{
        width: 20, height: 20, borderRadius: isStep ? 6 : 5,
        border: `2px solid ${task.done ? "#34d399" : "#2d3348"}`,
        background: task.done ? "#34d399" : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0, marginTop: 1, fontSize: 11,
        color: task.done ? "#08090d" : color, fontWeight: 700, fontFamily: "monospace",
        transition: "all 0.15s",
      }}>
        {task.done ? "✓" : isStep ? stepNum : ""}
      </div>
      <span style={{
        fontSize: 13, color: task.done ? "#3d4460" : "#cdd3e0",
        textDecoration: task.done ? "line-through" : "none", lineHeight: 1.5,
        transition: "all 0.15s",
      }}>
        {task.text}
      </span>
    </div>
  );
}

function Stat({ label, value, color }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontFamily: "monospace", fontSize: 18, fontWeight: 700, color, letterSpacing: -0.5 }}>{value}</div>
      <div style={{ fontSize: 10, color: "#3d4460", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
    </div>
  );
}

function StatCard({ label, value, sub, color }) {
  return (
    <div style={{ background: "#0e1015", border: "1px solid #1e2230", borderRadius: 10, padding: "14px 16px", textAlign: "center" }}>
      <div style={{ fontSize: 10, color: "#6b7394", fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>{label}</div>
      <div style={{ fontFamily: "monospace", fontSize: 22, fontWeight: 700, color, letterSpacing: -1 }}>{value}</div>
      <div style={{ fontSize: 11, color: "#3d4460", marginTop: 2 }}>{sub}</div>
    </div>
  );
}

// ═══ MAIN APP ═══

export default function App() {
  const [data, setData] = useState(() => mergeWithInitial(loadData()));
  const [activeMonth, setActiveMonth] = useState(0);
  const [view, setView] = useState("progress");
  const [noteText, setNoteText] = useState("");
  const [noteMonth, setNoteMonth] = useState("general");
  const [logHours, setLogHours] = useState("");
  const [logDesc, setLogDesc] = useState("");
  const [logMonth, setLogMonth] = useState("m1");
  const [expandedWeeks, setExpandedWeeks] = useState({});
  const [expandedProjects, setExpandedProjects] = useState({});

  // Auto-save on data change
  useEffect(() => {
    saveData(data);
  }, [data]);

  const update = useCallback((fn) => {
    setData((prev) => {
      const nd = JSON.parse(JSON.stringify(prev));
      fn(nd);
      return nd;
    });
  }, []);

  const toggleTask = (mi, wi, ti) => update((d) => {
    d.months[mi].weeks[wi].tasks[ti].done = !d.months[mi].weeks[wi].tasks[ti].done;
  });

  const toggleProjectStep = (mi, si) => update((d) => {
    d.months[mi].project.steps[si].done = !d.months[mi].project.steps[si].done;
    d.months[mi].project.done = d.months[mi].project.steps.every((s) => s.done);
  });

  const addNote = () => {
    if (!noteText.trim()) return;
    update((d) => {
      d.notes.unshift({
        id: Date.now().toString(), text: noteText, month: noteMonth,
        date: new Date().toLocaleDateString("pt-BR"),
        time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
      });
    });
    setNoteText("");
  };

  const deleteNote = (id) => update((d) => { d.notes = d.notes.filter((n) => n.id !== id); });

  const addLog = () => {
    if (!logHours || !logDesc.trim()) return;
    update((d) => {
      d.studyLog.unshift({
        id: Date.now().toString(), hours: parseFloat(logHours), desc: logDesc,
        month: logMonth, date: new Date().toLocaleDateString("pt-BR"),
      });
    });
    setLogHours("");
    setLogDesc("");
  };

  const deleteLog = (id) => update((d) => { d.studyLog = d.studyLog.filter((l) => l.id !== id); });

  const resetAll = () => {
    if (confirm("Tem certeza? Isso apagará TODO o seu progresso!")) {
      setData(JSON.parse(JSON.stringify(INITIAL_DATA)));
    }
  };

  // ═══ Calculations ═══
  const totalTasks = data.months.reduce((a, m) => a + m.weeks.reduce((b, w) => b + w.tasks.length, 0) + m.project.steps.length, 0);
  const doneTasks = data.months.reduce((a, m) => a + m.weeks.reduce((b, w) => b + w.tasks.filter((t) => t.done).length, 0) + m.project.steps.filter((s) => s.done).length, 0);
  const progress = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;
  const totalHoursPlanned = data.months.reduce((a, m) => a + m.weeks.reduce((b, w) => b + w.hours, 0), 0);
  const totalHoursLogged = data.studyLog.reduce((a, l) => a + l.hours, 0);
  const projectsDone = data.months.filter((m) => m.project.done).length;

  const getMonthProgress = (m) => {
    const total = m.weeks.reduce((a, w) => a + w.tasks.length, 0) + m.project.steps.length;
    const done = m.weeks.reduce((a, w) => a + w.tasks.filter((t) => t.done).length, 0) + m.project.steps.filter((s) => s.done).length;
    return total > 0 ? Math.round((done / total) * 100) : 0;
  };

  const cm = data.months[activeMonth];

  return (
    <div style={{ background: "#08090d", minHeight: "100vh", fontFamily: "'Segoe UI', 'Helvetica Neue', sans-serif", color: "#cdd3e0" }}>
      {/* ═══ HEADER ═══ */}
      <div style={{ background: "#0e1015", borderBottom: "1px solid #1e2230", padding: "20px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, #34d399, #38bdf8)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, fontWeight: 800, color: "#08090d" }}>M</div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#eef0f6", letterSpacing: -0.5 }}>MedBridge Academy</div>
              <div style={{ fontSize: 12, color: "#6b7394" }}>Trilha de Hardware Hacking & RE</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
            <Stat label="Progresso" value={`${progress}%`} color="#34d399" />
            <Stat label="Horas" value={`${totalHoursLogged.toFixed(1)}h`} color="#38bdf8" />
            <Stat label="Projetos" value={`${projectsDone}/7`} color="#a78bfa" />
            <Stat label="Tarefas" value={`${doneTasks}/${totalTasks}`} color="#fbbf24" />
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ background: "#0e1015", padding: "0 24px 16px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ height: 6, background: "#1e2230", borderRadius: 3, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, #34d399, #38bdf8, #a78bfa)", borderRadius: 3, transition: "width 0.5s ease" }} />
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "20px 24px" }}>
        {/* ═══ TABS ═══ */}
        <div style={{ display: "flex", gap: 4, marginBottom: 24, background: "#0e1015", padding: 4, borderRadius: 10, border: "1px solid #1e2230", width: "fit-content", flexWrap: "wrap" }}>
          {[
            { key: "progress", label: "📊 Progresso" },
            { key: "notes", label: "📝 Notas" },
            { key: "log", label: "⏱️ Horas" },
            { key: "tools", label: "🔧 Ferramentas" },
          ].map((tab) => (
            <button key={tab.key} onClick={() => setView(tab.key)} style={{
              padding: "8px 18px", borderRadius: 7, fontSize: 13, fontWeight: 600, cursor: "pointer",
              transition: "all 0.2s", background: view === tab.key ? "rgba(52,211,153,0.1)" : "transparent",
              color: view === tab.key ? "#34d399" : "#6b7394",
              border: view === tab.key ? "1px solid rgba(52,211,153,0.2)" : "1px solid transparent",
            }}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* ═══ PROGRESS ═══ */}
        {view === "progress" && (
          <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 20 }}>
            {/* Sidebar months */}
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {data.months.map((m, idx) => {
                const mp = getMonthProgress(m);
                return (
                  <button key={m.id} onClick={() => setActiveMonth(idx)} style={{
                    padding: "14px 16px", border: `1px solid ${activeMonth === idx ? m.color + "33" : "#1e2230"}`,
                    borderRadius: 10, background: activeMonth === idx ? m.color + "0a" : "#0e1015",
                    cursor: "pointer", textAlign: "left", transition: "all 0.2s", position: "relative", overflow: "hidden",
                  }}>
                    <div style={{ position: "absolute", bottom: 0, left: 0, height: 2, width: `${mp}%`, background: m.color, opacity: 0.6, transition: "width 0.4s" }} />
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontFamily: "monospace", fontSize: 11, fontWeight: 700, color: m.color, background: m.color + "15", padding: "2px 8px", borderRadius: 5, border: `1px solid ${m.color}25` }}>M{m.num}</span>
                      <span style={{ fontSize: 13, fontWeight: 600, color: activeMonth === idx ? "#eef0f6" : "#cdd3e0", flex: 1 }}>{m.title}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8 }}>
                      <div style={{ flex: 1, height: 4, background: "#1e2230", borderRadius: 2, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${mp}%`, background: m.color, borderRadius: 2, transition: "width 0.4s" }} />
                      </div>
                      <span style={{ fontFamily: "monospace", fontSize: 11, color: m.color, fontWeight: 600 }}>{mp}%</span>
                    </div>
                  </button>
                );
              })}
              <button onClick={resetAll} style={{ marginTop: 12, padding: 10, border: "1px solid #2a1520", borderRadius: 8, background: "#150a10", color: "#fb7185", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                🗑️ Resetar tudo
              </button>
            </div>

            {/* Main panel */}
            <div>
              <div style={{ padding: "20px 24px", background: "#0e1015", border: `1px solid ${cm.color}22`, borderRadius: 14, marginBottom: 16, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${cm.color}, transparent)` }} />
                <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 6, flexWrap: "wrap" }}>
                  <span style={{ fontFamily: "monospace", fontSize: 12, fontWeight: 700, color: cm.color, letterSpacing: 1 }}>MÊS {cm.num}{cm.num < 11 && cm.num > 2 ? `–${cm.num + 1}` : ""}</span>
                  <span style={{ fontSize: 22, fontWeight: 800, color: "#eef0f6", letterSpacing: -0.5 }}>{cm.title}</span>
                </div>
                <div style={{ fontSize: 14, color: "#6b7394" }}>{cm.goal}</div>
              </div>

              {cm.weeks.map((week, wi) => {
                const wk = `${activeMonth}-${wi}`;
                const isOpen = expandedWeeks[wk] !== false;
                const wd = week.tasks.filter((t) => t.done).length;
                return (
                  <div key={week.id} style={{ background: "#0e1015", border: "1px solid #1e2230", borderRadius: 12, marginBottom: 12, overflow: "hidden" }}>
                    <div onClick={() => setExpandedWeeks((p) => ({ ...p, [wk]: !isOpen }))} style={{ padding: "14px 18px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
                      <span style={{ fontFamily: "monospace", fontSize: 11, fontWeight: 700, padding: "3px 8px", borderRadius: 5, background: cm.color + "12", color: cm.color, border: `1px solid ${cm.color}25` }}>
                        {week.id.split("-").pop().toUpperCase()}
                      </span>
                      <span style={{ fontSize: 15, fontWeight: 700, color: "#eef0f6", flex: 1 }}>{week.title}</span>
                      <span style={{ fontFamily: "monospace", fontSize: 11, color: wd === week.tasks.length ? "#34d399" : "#6b7394" }}>{wd}/{week.tasks.length}</span>
                      <span style={{ fontFamily: "monospace", fontSize: 11, color: "#3d4460" }}>{week.hours}h</span>
                      <span style={{ color: "#3d4460", fontSize: 12, transition: "transform 0.2s", transform: isOpen ? "rotate(90deg)" : "rotate(0)" }}>▶</span>
                    </div>
                    {isOpen && (
                      <div style={{ padding: "0 18px 14px" }}>
                        {week.tasks.map((task, ti) => (
                          <TaskItem key={task.id} task={task} color={cm.color} onClick={() => toggleTask(activeMonth, wi, ti)} />
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Project */}
              <div style={{ border: `1px solid ${cm.color}30`, borderRadius: 14, background: "#0e1015", overflow: "hidden", marginTop: 16 }}>
                <div onClick={() => setExpandedProjects((p) => ({ ...p, [activeMonth]: !(p[activeMonth] ?? true) }))} style={{ padding: "16px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 20 }}>🚀</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: cm.color, fontFamily: "monospace", letterSpacing: 1, marginBottom: 2 }}>PROJETO PRÁTICO</div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: "#eef0f6" }}>{cm.project.title}</div>
                  </div>
                  {cm.project.done && <span style={{ background: "#34d39920", color: "#34d399", padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>✓ Concluído</span>}
                </div>
                {(expandedProjects[activeMonth] ?? true) && (
                  <div style={{ padding: "0 20px 20px" }}>
                    <div style={{ fontSize: 13, color: "#6b7394", marginBottom: 14 }}>{cm.project.description}</div>
                    {cm.project.steps.map((step, si) => (
                      <TaskItem key={step.id} task={step} color={cm.color} isStep stepNum={si + 1} onClick={() => toggleProjectStep(activeMonth, si)} />
                    ))}
                    <div style={{ marginTop: 14, padding: "10px 14px", borderRadius: 8, background: cm.color + "08", border: `1px solid ${cm.color}20`, fontSize: 12, fontWeight: 600, color: cm.color }}>
                      📦 Entregável: {cm.project.deliverable}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ═══ NOTES ═══ */}
        {view === "notes" && (
          <div style={{ maxWidth: 720 }}>
            <div style={{ background: "#0e1015", border: "1px solid #1e2230", borderRadius: 14, padding: 20, marginBottom: 20 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#eef0f6", marginBottom: 14 }}>📝 Nova Nota</div>
              <select value={noteMonth} onChange={(e) => setNoteMonth(e.target.value)} style={{ width: "100%", padding: "10px 12px", background: "#141720", border: "1px solid #1e2230", borderRadius: 8, color: "#cdd3e0", fontSize: 13, marginBottom: 10, outline: "none" }}>
                <option value="general">📌 Geral</option>
                {data.months.map((m) => <option key={m.id} value={m.id}>Mês {m.num}: {m.title}</option>)}
              </select>
              <textarea value={noteText} onChange={(e) => setNoteText(e.target.value)} placeholder="Anote descobertas, insights, links úteis, problemas encontrados..." rows={4} style={{ width: "100%", padding: 12, background: "#141720", border: "1px solid #1e2230", borderRadius: 8, color: "#cdd3e0", fontSize: 13, resize: "vertical", outline: "none", fontFamily: "inherit", lineHeight: 1.6 }} />
              <button onClick={addNote} style={{ marginTop: 10, padding: "10px 24px", background: "linear-gradient(135deg, #34d399, #38bdf8)", color: "#08090d", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>+ Salvar Nota</button>
            </div>
            {data.notes.length === 0 && <div style={{ textAlign: "center", padding: 40, color: "#3d4460", fontSize: 14 }}>Nenhuma nota ainda. Comece anotando suas descobertas!</div>}
            {data.notes.map((note) => (
              <div key={note.id} style={{ background: "#0e1015", border: "1px solid #1e2230", borderRadius: 10, padding: 16, marginBottom: 8 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <span style={{ fontFamily: "monospace", fontSize: 10, padding: "2px 8px", borderRadius: 4, background: "#141720", color: "#6b7394", border: "1px solid #1e2230" }}>
                    {note.month === "general" ? "📌 Geral" : `Mês ${data.months.find((m) => m.id === note.month)?.num || "?"}`}
                  </span>
                  <span style={{ fontFamily: "monospace", fontSize: 10, color: "#3d4460" }}>{note.date} {note.time}</span>
                  <button onClick={() => deleteNote(note.id)} style={{ marginLeft: "auto", background: "none", border: "none", color: "#3d4460", cursor: "pointer", fontSize: 14 }}>×</button>
                </div>
                <div style={{ fontSize: 13, color: "#cdd3e0", lineHeight: 1.6, whiteSpace: "pre-wrap" }}>{note.text}</div>
              </div>
            ))}
          </div>
        )}

        {/* ═══ LOG ═══ */}
        {view === "log" && (
          <div style={{ maxWidth: 720 }}>
            <div style={{ background: "#0e1015", border: "1px solid #1e2230", borderRadius: 14, padding: 20, marginBottom: 20 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#eef0f6", marginBottom: 14 }}>⏱️ Registrar Horas de Estudo</div>
              <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 10, marginBottom: 10 }}>
                <input type="number" step="0.5" min="0.5" value={logHours} onChange={(e) => setLogHours(e.target.value)} placeholder="Horas" style={{ padding: "10px 12px", background: "#141720", border: "1px solid #1e2230", borderRadius: 8, color: "#cdd3e0", fontSize: 13, outline: "none" }} />
                <select value={logMonth} onChange={(e) => setLogMonth(e.target.value)} style={{ padding: "10px 12px", background: "#141720", border: "1px solid #1e2230", borderRadius: 8, color: "#cdd3e0", fontSize: 13, outline: "none" }}>
                  {data.months.map((m) => <option key={m.id} value={m.id}>Mês {m.num}: {m.title}</option>)}
                </select>
              </div>
              <input type="text" value={logDesc} onChange={(e) => setLogDesc(e.target.value)} placeholder="O que você estudou/praticou?" onKeyDown={(e) => e.key === "Enter" && addLog()} style={{ width: "100%", padding: "10px 12px", background: "#141720", border: "1px solid #1e2230", borderRadius: 8, color: "#cdd3e0", fontSize: 13, outline: "none", marginBottom: 10 }} />
              <button onClick={addLog} style={{ padding: "10px 24px", background: "linear-gradient(135deg, #38bdf8, #a78bfa)", color: "#08090d", border: "none", borderRadius: 8, fontWeight: 700, fontSize: 13, cursor: "pointer" }}>+ Registrar</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 20 }}>
              <StatCard label="Total Logado" value={`${totalHoursLogged.toFixed(1)}h`} sub={`de ${totalHoursPlanned}h planejadas`} color="#38bdf8" />
              <StatCard label="Sessões" value={data.studyLog.length} sub="registradas" color="#a78bfa" />
              <StatCard label="Média/Sessão" value={data.studyLog.length > 0 ? `${(totalHoursLogged / data.studyLog.length).toFixed(1)}h` : "—"} sub="por registro" color="#34d399" />
            </div>
            {data.studyLog.length === 0 && <div style={{ textAlign: "center", padding: 40, color: "#3d4460", fontSize: 14 }}>Nenhuma hora registrada. Comece a estudar!</div>}
            {data.studyLog.map((log) => (
              <div key={log.id} style={{ background: "#0e1015", border: "1px solid #1e2230", borderRadius: 10, padding: "12px 16px", marginBottom: 6, display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontFamily: "monospace", fontSize: 14, fontWeight: 700, color: "#38bdf8", minWidth: 50 }}>{log.hours}h</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: "#cdd3e0" }}>{log.desc}</div>
                  <div style={{ fontSize: 11, color: "#3d4460", marginTop: 2, fontFamily: "monospace" }}>{log.date} · Mês {data.months.find((m) => m.id === log.month)?.num}</div>
                </div>
                <button onClick={() => deleteLog(log.id)} style={{ background: "none", border: "none", color: "#3d4460", cursor: "pointer", fontSize: 14 }}>×</button>
              </div>
            ))}
          </div>
        )}

        {/* ═══ TOOLS ═══ */}
        {view === "tools" && (
          <div style={{ maxWidth: 840 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: "#eef0f6", marginBottom: 16 }}>🔧 Kit de Ferramentas por Fase</div>
            {[
              { title: "💰 Bancada Essencial (~R$ 800–1.200)", color: "#34d399", items: ["Estação solda T12 (~R$150)", "Multímetro UNI-T UT61E (~R$250)", "Fonte bancada 30V/5A (~R$200)", "Lupa LED + Kit chaves (~R$100)", "Pulseira ESD + tapete (~R$50)", "Kit prática SMD (~R$15)"] },
              { title: "📡 Instrumentação (~R$ 2.000–4.000)", color: "#38bdf8", items: ["Osciloscópio Rigol DS1054Z (~R$1.800)", "Analisador lógico Saleae clone 8ch (~R$60)", "Estação ar quente 858D (~R$200)", "Cabos e pontas de prova (~R$100)"] },
              { title: "🔓 Hardware Hacking (~R$ 200–500)", color: "#fbbf24", items: ["CH341A USB Programmer (~R$30)", "SOIC8 Test Clip (~R$20)", "FTDI FT232RL USB-Serial (~R$25)", "Bus Pirate (~R$80)", "ST-Link V2 (~R$30)", "Jumper wires + breadboard (~R$30)"] },
              { title: "💻 Software (Gratuito)", color: "#a78bfa", items: ["Ghidra (RE)", "Wireshark (rede)", "PulseView/Sigrok (lógico)", "KiCad (PCB)", "Orthanc (PACS)", "DCMTK (DICOM CLI)", "Mirth Connect (HL7)", "QEMU (emulação)", "binwalk + flashrom", "Python + pyserial + pydicom"] },
            ].map((cat, ci) => (
              <div key={ci} style={{ background: "#0e1015", border: "1px solid #1e2230", borderRadius: 12, padding: 18, marginBottom: 12 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: cat.color, marginBottom: 12 }}>{cat.title}</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
                  {cat.items.map((item, ii) => (
                    <div key={ii} style={{ fontSize: 13, color: "#cdd3e0", padding: "6px 10px", background: "#141720", borderRadius: 6, border: "1px solid #1e2230" }}>{item}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
