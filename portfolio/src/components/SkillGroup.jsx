import {
  siPython, siOpenjdk, siJavascript, siC, siCplusplus, siDart,
  siReact, siHtml5, siCss, siTailwindcss, siFlutter, siDotnet,
  siNodedotjs, siExpress, siDjango, siPhp, siJsonwebtokens,
  siPostgresql, siMysql, siGit, siGithub, siLinux, siVite, siNpm,
} from "simple-icons";
import {
  Database, Terminal, Network, Workflow, Cpu, Boxes, Server,
  ChartNoAxesCombined, BrainCircuit, ShieldCheck, MonitorSmartphone,
} from "lucide-react";

const brands = {
  Python: siPython, Java: siOpenjdk, JavaScript: siJavascript, C: siC,
  "C++": siCplusplus, Dart: siDart, React: siReact, HTML: siHtml5,
  CSS: siCss, "Tailwind CSS": siTailwindcss, Flutter: siFlutter,
  ".NET": siDotnet, "Node.js": siNodedotjs, "Express.js": siExpress,
  Django: siDjango, PHP: siPhp, JWT: siJsonwebtokens,
  PostgreSQL: siPostgresql, MySQL: siMysql, Git: siGit, GitHub: siGithub,
  Linux: siLinux, Vite: siVite, npm: siNpm,
};

const symbols = {
  "VS Code": Terminal, "REST APIs": Server, Authentication: ShieldCheck,
  DSA: Workflow, "Operating Systems": Cpu, Networking: Network, OOP: Boxes,
  "Machine learning": BrainCircuit, "Data visualization": ChartNoAxesCombined,
  "Responsive design": MonitorSmartphone,
};

function SkillIcon({ name }) {
  const brand = brands[name];
  if (brand) return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={brand.path}/></svg>;
  if (name === "C#") return <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M12 0 23 6v12l-11 6L1 18V6Z"/>
    <text x="12" y="16" textAnchor="middle" fill="white" fontSize="11" fontWeight="800">C#</text>
  </svg>;
  const Icon = symbols[name] || Database;
  return <Icon aria-hidden="true"/>;
}

export default function SkillGroup({ title, skills, expanded }) {
  return <details open={expanded}>
    <summary>{title}</summary>
    <ul className="skill-list">
      {skills.map((name, index) => (
        <li key={name} style={{ "--delay": index * 35 + "ms" }}>
          <SkillIcon name={name}/>{name}
        </li>
      ))}
    </ul>
  </details>;
}
