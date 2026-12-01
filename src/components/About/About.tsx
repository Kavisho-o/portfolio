import { useEffect } from "react";
import { Container } from "./styles";

import python from "../../assets/python.svg";
import KavishGupta from "../../assets/KG.png";
import cppIcon from "../../assets/CPP-icon.png";
import codingImage from "../../assets/coding.png";

import swiftIcon from "../../assets/swift.svg";
import pytorchIcon from "../../assets/pytorch.svg";
import sklearnIcon from "../../assets/scikit-learn.svg";
import fastapiIcon from "../../assets/fastapi.svg";
import dockerIcon from "../../assets/docker.svg";
import postgresIcon from "../../assets/postgresql.svg";
import mysqlIcon from "../../assets/mysql-icon.svg";
import gitIcon from "../../assets/git.svg";
import numpyIcon from "../../assets/numpy.svg";
import pandasIcon from "../../assets/pandas.svg";
import langchainIcon from "../../assets/langchain.svg";

import AOS from "aos";
import "aos/dist/aos.css";

export function About() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
      {/* About Me Section */}
      <Container id="about">
        {/* Text from left → fade-right */}
        <div className="about-text">
          <h2 data-aos="fade-right">About me</h2>
          <p data-aos="fade-right" data-aos-delay="100">
            Hi there! I'm Kavish, an inquisitive problem-solver passionate about Data Structures, AI/ML, and Mathematics.
          </p>
          <p
            data-aos="fade-right"
            data-aos-delay="200"
            style={{ marginTop: "2rem", marginBottom: "2rem" }}
          >
            I build AI-powered applications and scalable backend systems, specializing in LLM integrations, RAG pipelines, and machine learning.
          </p>

          <div className="education" data-aos="fade-right" data-aos-delay="300">
            <h3>Education:</h3>
            <h4>B.Tech in Electronics and Communications (EC)</h4>
            <p>KIET Group of Institutions | 2023 - 2027</p>
            <p>8.0 CGPA</p>
          </div>

          <div className="experience" data-aos="fade-right" data-aos-delay="400">
            <h3>Experience:</h3>
            <div>
              <h4>AI Engineer Intern</h4>
              <p>Merlin Voice (piext.tech) | Sep 2026 - Nov 2026</p>
              <p>Remote (Hyderabad)</p>
              <p>
                Developed Python-based speech profiling and benchmarking pipelines for
                English, Hindi, and Hinglish.
              </p>
              <p>
                Evaluated Whisper, CrisperWhisper, and GPT transcription models, improving
                filler-word detection through LLM-based evaluation.
              </p>
              <p>
                Built monitoring dashboards using Prometheus and Grafana and contributed
                to an iOS dictation application.
              </p>
            </div>
          </div>

          <h3 data-aos="fade-right" data-aos-delay="500">Here are my main skills:</h3>
          <div className="hard-skills">
            {[
              python,
              cppIcon,
              swiftIcon,
              pytorchIcon,
              sklearnIcon,
              fastapiIcon,
              langchainIcon,
              postgresIcon,
              mysqlIcon,
              dockerIcon,
              gitIcon,
              numpyIcon,
              pandasIcon
            ].map((icon, i) => (
              <div
                className="hability"
                key={i}
                data-aos="fade-up"
                data-aos-delay={100 + i * 50}
              >
                <img src={icon} alt="Skill icon" />
              </div>
            ))}
          </div>
        </div>

        {/* Image from right → fade-left */}
        <div className="about-image" data-aos="fade-left" data-aos-delay="600">
          <img src={KavishGupta} alt="Kavish Gupta" />
        </div>
      </Container>

      {/* Coding Profiles Section */}
      <Container id="coding-profiles">
        {/* Image from left → fade-right */}
        <div className="about-image" data-aos="fade-right">
          <img src={codingImage} alt="Coding Profiles Information" />
        </div>

        {/* Text from right → fade-left */}
        <div className="about-text" data-aos="fade-left">
          <h2>Coding Profiles</h2>
          <p style={{ marginBottom: "2rem" }}>
            I’m actively sharpening my problem-solving skills across multiple platforms:
          </p>
          
          <div className="profiles-grid">
            {/* LeetCode */}
            <div className="profile-card leetcode">
              <h3>LeetCode</h3>
              <div className="stats">
                <span className="number">1000+</span>
                <span className="label">Problems</span>
              </div>
              <p className="badge" style={{ color: "#006affeb" }}>Knight <span>(1940+)</span></p>
            </div>

            {/* CodeChef */}
            <div className="profile-card codechef">
              <h3>CodeChef</h3>
              <div className="stats">
                <span className="number">200+</span>
                <span className="label">Problems</span>
              </div>
              <p className="badge" style={{ color: "#570dd8e9" }}>4⭐ Coder <span>(1800+)</span></p>
            </div>

            {/* Codeforces */}
            <div className="profile-card codeforces">
              <h3>Codeforces</h3>
              <div className="stats">
                <span className="number">100+</span>
                <span className="label">Problems</span>
              </div>
              <p className="badge" style={{ color: "#00ffd0ff" }}>Newbie <span>(700+)</span></p>
            </div>

            {/* GeeksforGeeks */}
            <div className="profile-card gfg">
              <h3>GeeksforGeeks</h3>
              <div className="stats">
                <span className="number">400+</span>
                <span className="label">Problems</span>
              </div>
              <p className="badge" style={{ color: "var(--green)" }}>Institute Rank 147</p>
            </div>
          </div>
        </div>
      </Container>
    </>
  );  
}