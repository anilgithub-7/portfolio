import { useMemo, useState } from "react";
import ProjectCard, { ProjectProps } from "../ProjectCard";

/**
 * Every entry here is a repository that exists, with a link that resolves and
 * figures that were measured. Nothing is listed that was not built.
 */
const ALL_PROJECTS: ProjectProps[] = [
  {
    title: "chikitsa — clinical records agent",
    description:
      "Ask about your appointments, diagnoses and prescriptions in plain English. An LLM answers by calling tools against the clinic database, and every lookup it ran is shown alongside the answer.",
    note:
      "No tool the model can call takes a parameter meaning whose records. Which rows are readable is fixed from the session before the model runs, so a prompt injection has nothing to travel through. A test fails if any tool ever grows such a parameter.",
    tags: ["Agents", "Safety", "FastAPI"],
    metrics: [
      { value: "155", label: "tests" },
      { value: "0 / 26", label: "false positives" },
      { value: "13 / 13", label: "harmful refused" },
    ],
    githubUrl: "https://github.com/anilgithub-7/chikitsa",
    techStack: ["FastAPI", "SQLAlchemy 2", "Alembic", "Llama Guard 3", "Ollama", "React 19", "TypeScript"],
  },
  {
    title: "archivist — document notebook with grounded answers",
    description:
      "Ask questions about your own PDFs and get answers with citations to the page. Runs entirely on your machine, because the documents worth asking about are the ones you cannot paste into a hosted service.",
    note:
      "Three retrievers — dense, BM25 and TF-IDF — fused by reciprocal rank fusion rather than weighted scores, because a cosine similarity and a BM25 score share no scale and normalising them adds a parameter to tune per corpus.",
    tags: ["RAG", "Python", "FastAPI"],
    metrics: [
      { value: "195", label: "tests" },
      { value: "3", label: "retrievers fused" },
      { value: "~400ms", label: "search" },
    ],
    githubUrl: "https://github.com/anilgithub-7/archivist",
    techStack: ["FastAPI", "FAISS", "Qdrant", "BM25", "Celery", "PASETO", "Ollama", "React"],
  },
  {
    title: "Aarogya — hospital booking and live queue",
    description:
      "Digital tokens for an outpatient department, with the queue moving in real time so a patient knows whether waiting means twenty minutes or three hours.",
    note:
      "Tokens are issued under a database row lock with a unique constraint behind it, so two simultaneous check-ins cannot collide. The displayed wait is the median of that doctor's recent consultations, not the mean — one long appointment should not move the estimate for everyone behind it.",
    tags: ["Django", "Real-time", "Python"],
    metrics: [
      { value: "95", label: "tests" },
      { value: "row lock", label: "token issuance" },
      { value: "median", label: "wait estimate" },
    ],
    githubUrl: "https://github.com/anilgithub-7/aarogya",
    techStack: ["Django REST", "Channels", "Celery", "Redis", "React 19", "TypeScript"],
  },
  {
    title: "qwen3-quantization — 4-bit inference on a CPU",
    description:
      "Qwen3-0.6B quantised to 4-bit GGUF on a four-thread Windows machine with no GPU, measuring what the trade actually costs.",
    note:
      "Generation got 3.3x faster even though the arithmetic did not get cheaper, because generation at batch size one is memory-bandwidth-bound: quartering the bytes quarters the traffic. The perplexity figure comes with a caveat — the test corpus was small enough that the error bars overlap.",
    tags: ["Inference", "Python"],
    metrics: [
      { value: "−68%", label: "file size" },
      { value: "3.3×", label: "faster output" },
      { value: "+11%", label: "perplexity" },
    ],
    githubUrl: "https://github.com/anilgithub-7/qwen3-quantization",
    techStack: ["llama.cpp", "GGUF Q4_K_M", "GPTQ", "vLLM"],
  },
  {
    title: "ragforge-pdf — RAG preprocessing, on PyPI",
    description:
      "PDF text extraction, Markdown formatting, recursive chunking and sentence-transformer embeddings in a single call. Installable with pip.",
    note:
      "Takes bytes as well as a file path, because an upload arrives in memory and making callers write a temp file is the kind of friction that makes a library annoying. Chunk ids are deterministic so a vector store can upsert instead of accumulating duplicates.",
    tags: ["RAG", "Python"],
    metrics: [
      { value: "pip", label: "installable" },
      { value: "384", label: "embedding dims" },
      { value: "500/50", label: "chunk / overlap" },
    ],
    githubUrl: "https://github.com/anilgithub-7/ragforge-pdf",
    packageUrl: "https://pypi.org/project/ragforge-pdf/",
    techStack: ["PyMuPDF", "pymupdf4llm", "Sentence-Transformers"],
    status: "published",
  },
  {
    title: "plant-doctor — plant disease diagnosis",
    description:
      "Diagnose a plant disease from a leaf photo and get a treatment plan, running locally. A fixed-class CNN for known diseases, with a vision-language model for everything outside that set.",
    note:
      "A softmax classifier shown something outside its label set returns a confident wrong answer, which for a diagnostic tool is worse than admitting uncertainty. The VLM names what it sees with no predefined list, so 'something unusual' is an available answer.",
    tags: ["Computer Vision", "FastAPI"],
    metrics: [
      { value: "ONNX", label: "serving" },
      { value: "2-stage", label: "CNN + VLM" },
      { value: "local", label: "no API calls" },
    ],
    githubUrl: "https://github.com/anilgithub-7/plant-doctor",
    techStack: ["FastAPI", "ONNX Runtime", "Qwen2.5-VL", "React", "Vite"],
  },
  {
    title: "grpc-system-monitor — streaming telemetry",
    description:
      "A client subscribes once over gRPC and receives live CPU and memory readings until it disconnects.",
    note:
      "The stream loop is `while context.is_active()`, so it ends when the client leaves rather than after a fixed count. That one line is the difference between a subscription and a batch.",
    tags: ["Real-time", "Python"],
    metrics: [
      { value: "1", label: "connection" },
      { value: "HTTP/2", label: "transport" },
      { value: "protobuf", label: "contract" },
    ],
    githubUrl: "https://github.com/anilgithub-7/grpc-system-monitor",
    techStack: ["gRPC", "Protobuf", "psutil"],
  },
  {
    title: "realtime-eyemate — object detection that speaks",
    description:
      "A FastAPI service running YOLOv8 that says out loud what the camera sees, as an assistive tool for low vision. The backend works; the React Native client is unfinished.",
    note:
      "The hard part is not detection but what to say and when — the same chair is not news twice a second, and speech is slow enough that an unmanaged queue starts describing the past.",
    tags: ["Computer Vision", "FastAPI"],
    githubUrl: "https://github.com/anilgithub-7/realtime-eyemate",
    techStack: ["FastAPI", "YOLOv8", "TTS", "Expo"],
    status: "incomplete",
  },
  {
    title: "git-remind — a CLI that nudges you",
    description:
      "Reminds you to take breaks and to commit while you code, with time-of-day messages and desktop notifications.",
    tags: ["Python"],
    githubUrl: "https://github.com/anilgithub-7/git-remind",
    packageUrl: "https://pypi.org/project/git-remind/",
    techStack: ["Python", "click", "plyer"],
    status: "published",
  },
  {
    title: "text-classification-pipeline",
    description:
      "Preprocessing, sentence embeddings and logistic regression — a baseline that frequently beats a fine-tuned transformer on small datasets while training in seconds and staying interpretable.",
    tags: ["Python"],
    githubUrl: "https://github.com/anilgithub-7/text-classification-pipeline",
    techStack: ["scikit-learn", "Sentence-Transformers"],
  },
];

const FILTERS = ["All", "Agents", "RAG", "Safety", "Computer Vision", "Real-time", "Inference", "Django", "FastAPI"];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = useMemo(
    () =>
      activeFilter === "All"
        ? ALL_PROJECTS
        : ALL_PROJECTS.filter(
            (p) => p.tags.includes(activeFilter) || p.techStack.includes(activeFilter),
          ),
    [activeFilter],
  );

  return (
    <section id="projects" className="section">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="mb-4">Projects</h2>
          <div className="w-16 h-1 bg-primary mx-auto mb-6"></div>
          <p className="text-foreground/70 text-lg">
            Each of these is a repository you can open, with figures that were
            measured rather than estimated.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeFilter === filter
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted hover:bg-muted/80 text-foreground/70"
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          {filtered.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
