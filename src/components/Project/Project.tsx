import { useEffect } from "react";
import { Container } from "./styles";
import githubIcon from "../../assets/github.svg";
import AOS from "aos";
import "aos/dist/aos.css";

export function Project() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <Container id="project">
      <h2>My Projects</h2>
      <div className="projects">
        {[
          {
            title: "GitRAG : GitHub Codebase RAG Assistant",
            desc: "Source-cited question answering over any public Python repository. Chunks code with tree-sitter at function and class boundaries instead of fixed character counts, then retrieves with LangGraph query rewriting, BM25 + vector hybrid search and CrossEncoder reranking. Achieved 100% success on 10 held-out questions (667 chunks) and is deployed as a documented FastAPI service on Render.",
            github: "https://github.com/Kavisho-o/GitRAG",
            tech: ["LangGraph", "Hybrid Search", "ChromaDB", "FastAPI"],
          },
          {
            title: "AI-Inference-Gateway : Multi-Provider LLM Routing Layer",
            desc: "A FastAPI gateway that routes requests across five providers (Groq, OpenAI, Anthropic, Gemini, Ollama) with fallback chains and per-provider circuit breakers. Separates retryable from non-retryable errors to save retry budget, and adds token-bucket rate limiting, response caching and cost tracking from actual token usage, benchmarked under concurrent load.",
            github: "https://github.com/Kavisho-o/AI-Inference-Gateway",
            tech: ["FastAPI", "Circuit Breakers", "Rate Limiting", "Docker"],
          },
          {
            title: "ZEPHYR : Journey Risk Intelligence Platform",
            desc: "Travel risk scoring with departure-time simulation and SHAP explainability. A Random Forest engine scores route-segment risk (0-100) on synthetic India-specific data, validated under distribution shift, with SHAP attributions explaining every prediction. Served by a FastAPI backend with JWT auth that surfaces lower-risk departure slots.",
            github: "https://github.com/Kavisho-o/Z-Inference-Engine",
            tech: ["Random Forest", "SHAP", "FastAPI", "JWT Auth"],
          },
        ].map((project, index) => (
          <div
            className="project"
            key={index}
            data-aos="zoom-in-up"
            data-aos-duration="900"
            data-aos-easing="ease-out-back"
            data-aos-delay={index * 180}
          >
            <header>
              <svg
                width="50"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#23ce6b"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <title>Folder</title>
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">
                  <img src={githubIcon} alt="GitHub" />
                </a>
              </div>
            </header>
            <div className="body">
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
            </div>
            <footer>
              <ul className="tech-list">
                {project.tech.map((tech, idx) => (
                  <li key={idx}>{tech}</li>
                ))}
              </ul>
            </footer>
          </div>
        ))}
      </div>
    </Container>
  );
}