import { Github, ExternalLink, Package } from "lucide-react";

export interface ProjectProps {
  title: string;
  /** One line. What it is, not how impressive it is. */
  description: string;
  /** The decision worth defending. This is what a reader remembers. */
  note?: string;
  tags: string[];
  /** Two or three measured figures. Empty is better than invented. */
  metrics?: { value: string; label: string }[];
  githubUrl?: string;
  demoUrl?: string;
  packageUrl?: string;
  techStack: string[];
  status?: "live" | "published" | "incomplete";
}

const TAG_TONE: Record<string, string> = {
  Agents: "bg-tech-ai/10 text-tech-ai",
  RAG: "bg-tech-ai/10 text-tech-ai",
  Safety: "bg-tech-ml/10 text-tech-ml",
  "Computer Vision": "bg-tech-ml/10 text-tech-ml",
  Python: "bg-tech-python/10 text-tech-python",
  Django: "bg-tech-django/10 text-tech-django",
  FastAPI: "bg-tech-python/10 text-tech-python",
  "Real-time": "bg-tech-websocket/10 text-tech-websocket",
  Inference: "bg-tech-database/10 text-tech-database",
};

const ProjectCard = ({
  title,
  description,
  note,
  tags,
  metrics,
  githubUrl,
  demoUrl,
  packageUrl,
  techStack,
  status,
}: ProjectProps) => {
  return (
    <article className="group flex flex-col rounded-xl bg-card border border-border shadow-sm hover:border-primary/40 transition-colors">
      {/* Measured figures in place of a stock photograph. If a project has no
          number worth showing, it shows none rather than a decorative image. */}
      {metrics && metrics.length > 0 && (
        <div className="grid grid-cols-3 divide-x divide-border border-b border-border">
          {metrics.map((m) => (
            <div key={m.label} className="px-3 py-4 text-center">
              <div className="text-xl font-semibold tabular-nums tracking-tight">
                {m.value}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-foreground/50 mt-0.5">
                {m.label}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {tags.map((tag) => (
            <span
              key={tag}
              className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${
                TAG_TONE[tag] ?? "bg-muted text-foreground/70"
              }`}
            >
              {tag}
            </span>
          ))}
          {status === "published" && (
            <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
              on PyPI
            </span>
          )}
          {status === "incomplete" && (
            <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-muted text-foreground/60">
              backend only
            </span>
          )}
        </div>

        <h3 className="text-lg font-semibold tracking-tight mb-2">{title}</h3>
        <p className="text-sm text-foreground/70 leading-relaxed">{description}</p>

        {note && (
          <p className="text-sm text-foreground/60 leading-relaxed mt-3 pl-3 border-l-2 border-primary/30">
            {note}
          </p>
        )}

        <div className="flex flex-wrap gap-1.5 mt-4 mb-5">
          {techStack.map((t) => (
            <span
              key={t}
              className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-muted text-foreground/60"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 mt-auto pt-1 text-sm">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-foreground/70 hover:text-primary transition-colors"
            >
              <Github size={15} /> Code
            </a>
          )}
          {packageUrl && (
            <a
              href={packageUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-foreground/70 hover:text-primary transition-colors"
            >
              <Package size={15} /> Package
            </a>
          )}
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 text-foreground/70 hover:text-primary transition-colors"
            >
              <ExternalLink size={15} /> Live
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
