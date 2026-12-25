const yearNode = document.getElementById("year");
if (yearNode) yearNode.textContent = new Date().getFullYear();

const caseStudies = {
  "wpl-win": {
    type: "02 / MACHINE LEARNING · CRICKET ANALYTICS",
    title: "WPL Cricket Win Probability Engine",
    intro: "An end-to-end machine learning project that uses ball-by-ball Women's Premier League data to estimate the batting team's probability of winning and make match state easier to interpret.",
    metrics: [["90.98%", "HELD-OUT ACCURACY"], ["0.9666", "ROC-AUC"], ["BALL-BY-BALL", "INPUT DATA"]],
    sections: [
      ["The problem", "A scorecard gives a snapshot of a match, but it does not express how the match situation changes after each delivery. The project explores how historical ball-by-ball information can be transformed into a probability estimate that communicates the changing state of a match."],
      ["Project summary", "Built a complete workflow covering data preparation, feature engineering, model training, match-level evaluation and a Streamlit interface for historical match replay, live-style predictions and delivery-level analysis."],
      ["Data & inputs", "Used ball-by-ball WPL match data. Match context is represented through engineered delivery and innings-state features. The model was evaluated with a match-level train/test split so deliveries from the same match were not randomly scattered across both sets."],
      ["Technical approach", "Python and Pandas for data handling; Scikit-learn and XGBoost for modelling and evaluation; Streamlit for the interactive application. Reported evaluation metrics are 90.98% accuracy and 0.9666 ROC-AUC on held-out matches."],
      ["Engineering decisions & limitations", "The match-level split is important because it tests performance on unseen matches rather than relying on a random delivery split. The reported scores describe the evaluated dataset and should not be interpreted as a guarantee of live production performance. A production deployment would need monitoring, calibration checks and testing on new seasons."],
    ]
  },
  "performance-platform": {
    type: "01 / APPLICATION ENGINEERING · PLAYER PERFORMANCE",
    title: "Cricket Sports Performance Platform",
    intro: "A database-backed sports application designed to bring player performance, match analysis and training information into one structured analytics workflow.",
    metrics: [["9 TABLES", "RELATIONAL SCHEMA"], ["36", "AUTOMATED TESTS"], ["5 AREAS", "ANALYTICS MODULES"]],
    sections: [
      ["The problem", "Player and team information can become fragmented across separate spreadsheets or informal records. That makes it harder to review performance alongside training workloads, availability and operational context."],
      ["Project summary", "Built a modular cricket analytics platform using seeded sample data. The application covers batting and bowling, training workloads, injury and availability tracking, match analysis and equipment management."],
      ["Data & inputs", "The application uses a nine-table relational database populated with seeded sample data. It is a project dataset for demonstrating the workflow, not a live club or franchise data integration."],
      ["Technical approach", "Python, SQL and SQLAlchemy structure the data layer; Pandas supports analysis; Plotly and Streamlit provide interactive dashboards. The application is organised into database, analytics and presentation layers."],
      ["Engineering decisions & validation", "Separated application responsibilities into modules and wrote 36 automated Pytest tests covering core analytics logic. The use of sample data means real-world adoption would require data import, permissions, validation and workflow alignment with a team's existing systems."],
    ]
  },
  "auction-tool": {
    type: "03 / PLAYER INTELLIGENCE · CRICKET DATA APPLICATION",
    title: "WPL Auction Intelligence Tool",
    intro: "An interactive player analysis tool that helps organise player statistics into searchable comparisons and shortlists for auction-style evaluation.",
    metrics: [["PLAYER", "SEARCH & FILTER"], ["ROLE-BASED", "COMPARISON"], ["DOWNLOADABLE", "DATA & SHORTLISTS"]],
    sections: [
      ["The problem", "Player evaluation involves comparing several attributes at once. Reviewing individual records separately can make it difficult to narrow a pool of candidates or compare players by role."],
      ["Project summary", "Developed an interactive Streamlit tool for player search, role-based filtering and comparison using batting, bowling and auction-related statistics. It also supports downloadable player datasets and auction shortlists."],
      ["Data & inputs", "The tool works with player-level batting, bowling and auction-related statistical fields. The precise source, coverage and number of player records should be documented alongside the dataset before public release."],
      ["Technical approach", "Python and Pandas handle data preparation and filtering, while Streamlit provides the interactive search, comparison and shortlist workflow. Download features make the resulting selections easier to review outside the application."],
      ["Engineering decisions & limitations", "Role-based filtering and side-by-side comparison make the tool more task-focused than a flat player list. The output is intended to support evaluation, not make an automatic selection decision; context such as role requirements, opposition and budget still matters."],
    ]
  },
  "vigil-insight": {
    type: "04 / BACKEND ENGINEERING · LOCATION DATA",
    title: "Vigil Insight",
    intro: "A women-focused public safety monitoring concept that uses historical crime patterns and location-based analysis to communicate area risk.",
    metrics: [["NODE.JS", "BACKEND RUNTIME"], ["REST API", "SERVICE INTERFACE"], ["MONGODB", "DATA STORE"]],
    sections: [
      ["The problem", "People need location-aware context to make safer travel decisions, but raw historical incident records are difficult to interpret without filtering, geographic context and clear visual presentation."],
      ["Project summary", "Developed backend services for a public safety platform, including JWT-authenticated REST APIs and location-based crime visualisations. The broader concept includes risk visualisation and safety-oriented user workflows."],
      ["Data & inputs", "The analysis used a cleaned Chicago crime dataset focused on selected crime categories and geographic districts. The working dataset was reduced to approximately 5.3k records for the project. This is historical Chicago data, not Bengaluru crime data."],
      ["Technical approach", "Node.js and Express.js provide the API layer; MongoDB Atlas stores application data; JWT supports authenticated requests. Location fields support geographic visualisation and risk-oriented analysis."],
      ["Engineering decisions & limitations", "The project separates API access from the client-facing experience and uses token-based authentication. Historical crime data has reporting and coverage limitations; a real deployment would need local, current and carefully validated data, privacy safeguards and clear risk communication."],
    ]
  }
};

const modal = document.getElementById("caseStudyModal");
const title = document.getElementById("caseStudyTitle");
const type = document.getElementById("caseStudyType");
const intro = document.getElementById("caseStudyIntro");
const metrics = document.getElementById("caseStudyMetrics");
const sections = document.getElementById("caseStudySections");

function openCaseStudy(key) {
  const project = caseStudies[key];
  if (!project || !modal) return;
  type.textContent = project.type;
  title.textContent = project.title;
  intro.textContent = project.intro;
  metrics.innerHTML = project.metrics.map(([value, label]) =>
    `<div class="case-metric"><strong>${value}</strong><span>${label}</span></div>`
  ).join("");
  sections.innerHTML = project.sections.map(([heading, body, wide]) =>
    `<section class="case-section${wide ? " wide" : ""}"><h3>${heading}</h3><p>${body}</p></section>`
  ).join("");
  modal.showModal();
  document.body.classList.add("modal-open");
}

function closeCaseStudy() {
  if (modal?.open) modal.close();
  document.body.classList.remove("modal-open");
}

document.querySelectorAll("[data-open-project]").forEach(card => {
  card.addEventListener("click", event => {
    if (event.target.closest("a, button")) return;
    openCaseStudy(card.dataset.openProject);
  });
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openCaseStudy(card.dataset.openProject);
    }
  });
});
document.querySelectorAll(".case-study-trigger").forEach(button => {
  button.addEventListener("click", event => {
    event.stopPropagation();
    openCaseStudy(button.dataset.project);
  });
});
document.querySelector(".modal-close")?.addEventListener("click", closeCaseStudy);
modal?.addEventListener("click", event => {
  if (event.target === modal) closeCaseStudy();
});
modal?.addEventListener("close", () => document.body.classList.remove("modal-open"));
