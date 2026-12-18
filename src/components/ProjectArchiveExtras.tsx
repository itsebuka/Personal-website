"use client";

import dynamic from "next/dynamic";

const CadViewer = dynamic(() => import("@/components/CadViewer"), { ssr: false });
const PcbViewer = dynamic(() => import("@/components/PcbViewer"), { ssr: false });

const cadBase = "https://raw.githubusercontent.com/itsebuka/Hardware-design-portfolio/main/";
const pcbBase = "https://raw.githubusercontent.com/itsebuka/PCB-Design-Core/main/";

const cadModels = [
  { name: "Golden Fishtank", file: "Golden%20Fishtank.stl" },
  { name: "Shang Tsung's Throne", file: "Shang%20tsungs%20throne.stl" },
];

const pcbBoards = [
  { name: "LiPo Battery Charger PCB", url: `${pcbBase}LiPo%20Battery%20Charger%20PCB/LiPo%20Battery%20Charger%20PCB.kicad_pcb`, desc: "Single-cell LiPo charger with TP4056 IC, USB-C input, LED indicators and protection circuitry." },
  { name: "Magnitude Comparator PCB", url: `${pcbBase}Magnitude%20Comparator/Magnitude%20Comparator.kicad_pcb`, desc: "4-bit magnitude comparator logic board using 74HC85 ICs with THT layout." },
  { name: "LM555 Test Board", url: `${pcbBase}LM555%20TESTBOARD/LM555%20TESTBOARD.kicad_pcb`, desc: "Astable and monostable timer circuit on a compact test board for signal generation." },
];

export default function ProjectArchiveExtras({ projectId }: { projectId: string }) {
  if (projectId === "hardware-archive") {
    return <section className="card detail-section"><p className="eyebrow">Interactive archive</p><h2>Inspect selected CAD models</h2><div className="video-grid">{cadModels.map((model) => <div className="card" style={{ padding: 12 }} key={model.file}><CadViewer url={cadBase + model.file} name={model.name} height={340} /><p className="muted" style={{ fontSize: 12, margin: "10px 0 0" }}>{model.name}</p></div>)}</div></section>;
  }
  if (projectId === "pcb-design-core") {
    return <section className="card detail-section"><p className="eyebrow">Interactive archive</p><h2>Inspect selected PCB layouts</h2><div className="video-grid">{pcbBoards.map((board) => <div className="card" style={{ padding: 12 }} key={board.url}><PcbViewer pcbUrl={board.url} boardName={board.name} height={340} /><p className="muted" style={{ fontSize: 12, margin: "10px 0 4px" }}>{board.name}</p><p className="faint" style={{ fontSize: 12, margin: 0 }}>{board.desc}</p></div>)}</div></section>;
  }
  return null;
}
