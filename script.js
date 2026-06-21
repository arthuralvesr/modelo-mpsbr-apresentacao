const slides = Array.from(document.querySelectorAll(".slide"));
const previousButton = document.getElementById("prevBtn");
const nextButton = document.getElementById("nextBtn");
const fullscreenButton = document.getElementById("fullscreenBtn");
const slideCounter = document.getElementById("slideCounter");
const progressBar = document.getElementById("progressBar");
const simLevel = document.getElementById("simLevel");
const simLevelName = document.getElementById("simLevelName");
const simTitle = document.getElementById("simTitle");
const simStory = document.getElementById("simStory");
const simEvidence = document.getElementById("simEvidence");
const evolveButton = document.getElementById("evolveBtn");
const resetSimButton = document.getElementById("resetSimBtn");
const healthOrg = document.getElementById("healthOrg");
const healthQuality = document.getElementById("healthQuality");
const healthPredictability = document.getElementById("healthPredictability");
const simSteps = Array.from(document.querySelectorAll(".sim-step"));

let currentSlide = 0;
let currentLevel = 0;

const maturityJourney = [
  {
    level: "G",
    name: "Parcialmente Gerenciado",
    title: "Projetos começam a ser controlados",
    story: "A AELR ainda trabalha de forma simples, mas já começa a planejar projetos, acompanhar prazos e registrar requisitos dos clientes.",
    evidence: [
      "Cronograma básico do projeto.",
      "Lista de requisitos revisada com o cliente.",
      "Acompanhamento do que foi planejado."
    ],
    health: [28, 24, 22]
  },
  {
    level: "F",
    name: "Gerenciado",
    title: "A empresa passa a medir e controlar",
    story: "Agora a AELR registra métricas, controla versões e verifica se o processo está sendo seguido pela equipe.",
    evidence: [
      "Indicadores de prazo, defeitos e esforço.",
      "Controle de configuração do produto.",
      "Auditorias simples de garantia da qualidade."
    ],
    health: [42, 38, 36]
  },
  {
    level: "E",
    name: "Parcialmente Definido",
    title: "Boas práticas viram padrão da organização",
    story: "A empresa deixa de depender só da experiência de cada pessoa e define processos comuns, treinamentos e papéis mais claros.",
    evidence: [
      "Processo padrão para novos projetos.",
      "Treinamento para equipes novas.",
      "Repositório de práticas e modelos."
    ],
    health: [58, 50, 48]
  },
  {
    level: "D",
    name: "Largamente Definido",
    title: "A engenharia do produto fica mais forte",
    story: "A AELR melhora a forma de desenvolver requisitos, integrar produto, verificar entregas e validar com o cliente.",
    evidence: [
      "Critérios de aceite antes da entrega.",
      "Testes de verificação planejados.",
      "Integração de componentes controlada."
    ],
    health: [68, 64, 58]
  },
  {
    level: "C",
    name: "Definido",
    title: "Os processos são usados de forma consistente",
    story: "Os processos estão documentados, institucionalizados e aplicados de modo mais uniforme entre projetos e equipes.",
    evidence: [
      "Políticas organizacionais claras.",
      "Processos repetíveis em diferentes projetos.",
      "Lições aprendidas alimentando melhorias."
    ],
    health: [78, 74, 70]
  },
  {
    level: "B",
    name: "Gerenciado Quantitativamente",
    title: "Decisões passam a ser baseadas em dados",
    story: "A empresa usa análise quantitativa para prever resultados, entender variações e tomar decisões com menos achismo.",
    evidence: [
      "Metas quantitativas para desempenho.",
      "Análise estatística de processos críticos.",
      "Previsões de prazo e qualidade com dados históricos."
    ],
    health: [88, 84, 86]
  },
  {
    level: "A",
    name: "Em Otimização",
    title: "A melhoria contínua vira rotina",
    story: "A AELR identifica causas de problemas, testa inovações e melhora continuamente seus processos e produtos.",
    evidence: [
      "Análise de causa raiz dos principais defeitos.",
      "Experimentos de melhoria no processo.",
      "Inovações avaliadas por impacto real."
    ],
    health: [96, 94, 95]
  }
];

function fitSlideToViewport() {
  const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
  document.documentElement.style.setProperty("--scale", scale);
}

function showSlide(index) {
  currentSlide = Math.max(0, Math.min(index, slides.length - 1));

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === currentSlide);
    slide.setAttribute("aria-hidden", String(slideIndex !== currentSlide));
  });

  previousButton.disabled = currentSlide === 0;
  nextButton.disabled = currentSlide === slides.length - 1;
  slideCounter.textContent = `${currentSlide + 1} / ${slides.length}`;
  progressBar.style.width = `${((currentSlide + 1) / slides.length) * 100}%`;
  document.title = `MPS.BR | Slide ${currentSlide + 1}`;
}

function nextSlide() {
  showSlide(currentSlide + 1);
}

function previousSlide() {
  showSlide(currentSlide - 1);
}

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
    return;
  }

  document.exitFullscreen?.();
}

function renderSimulation(levelIndex) {
  if (!simLevel) {
    return;
  }

  currentLevel = Math.max(0, Math.min(levelIndex, maturityJourney.length - 1));
  const levelData = maturityJourney[currentLevel];

  simLevel.textContent = levelData.level;
  simLevelName.textContent = levelData.name;
  simTitle.textContent = levelData.title;
  simStory.textContent = levelData.story;
  simEvidence.innerHTML = levelData.evidence.map((item) => `<li>${item}</li>`).join("");

  healthOrg.style.width = `${levelData.health[0]}%`;
  healthQuality.style.width = `${levelData.health[1]}%`;
  healthPredictability.style.width = `${levelData.health[2]}%`;
  evolveButton.disabled = currentLevel === maturityJourney.length - 1;
  evolveButton.textContent = currentLevel === maturityJourney.length - 1 ? "Nível máximo" : "Evoluir nível";

  simSteps.forEach((step, stepIndex) => {
    step.classList.toggle("done", stepIndex < currentLevel);
    step.classList.toggle("active", stepIndex === currentLevel);
  });
}

previousButton.addEventListener("click", previousSlide);
nextButton.addEventListener("click", nextSlide);
fullscreenButton.addEventListener("click", toggleFullscreen);
evolveButton?.addEventListener("click", () => renderSimulation(currentLevel + 1));
resetSimButton?.addEventListener("click", () => renderSimulation(0));
simSteps.forEach((step) => {
  step.addEventListener("click", () => {
    renderSimulation(Number(step.dataset.levelIndex));
  });
});

window.addEventListener("resize", fitSlideToViewport);

document.addEventListener("keydown", (event) => {
  const activeTag = document.activeElement?.tagName;
  const isUsingControl = activeTag === "BUTTON" || activeTag === "A";
  const forwardKeys = ["ArrowRight", "ArrowDown", "PageDown", " ", "Enter"];
  const backKeys = ["ArrowLeft", "ArrowUp", "PageUp", "Backspace"];

  if (isUsingControl && (event.key === " " || event.key === "Enter")) {
    return;
  }

  if (forwardKeys.includes(event.key)) {
    event.preventDefault();
    nextSlide();
  }

  if (backKeys.includes(event.key)) {
    event.preventDefault();
    previousSlide();
  }

  if (event.key.toLowerCase() === "f") {
    toggleFullscreen();
  }

  if (event.key === "Home") {
    showSlide(0);
  }

  if (event.key === "End") {
    showSlide(slides.length - 1);
  }
});

fitSlideToViewport();
showSlide(0);
renderSimulation(0);
