// MODIFIEZ SEULEMENT CE FICHIER pour mettre le site à jour.
// Ajoutez un nouvel élément { ... }, en haut de la liste, suivi d'une virgule.
window.SITE = {
  // status : "Published", "Submitted", "In preparation" ou "Software"
  // topics : "safety" et/ou "access" (filtres du treillis)
  // link : DOI ou URL ; data : dossier des données, ex. "datasets/mon-article" ("" si aucun)
  publications: [
    { year: 2026, status: "Published", topics: ["safety"], title: "A Lightweight Formal Framework for Behavioral Safety Auditing of Large Language Models in Cloud Infrastructures",
      authors: "A. Waffo Kouhoué, T. Bouétou Bouétou", venue: "Journal of Computer and Communications 14(6), 87-101", link: "", data: "datasets/2026-llm-safety" },
    { year: 2026, status: "In preparation", topics: ["safety"], title: "Mapping the Sentience Frontier: Formal Analysis of Consciousness Indicators in AI Architectures",
      authors: "A. Waffo Kouhoué et al.", venue: "", link: "", data: "" },
    { year: 2021, status: "Published", topics: ["access"], title: "Exploring Variability of Visual Accessibility Options in Operating Systems",
      authors: "A. Waffo Kouhoué, Y. Bonavero, T. Bouétou Bouétou, M. Huchard", venue: "Future Internet 13(9), 230", link: "https://doi.org/10.3390/fi13090230", data: "datasets/2021-accessibility-os" },
    { year: 2017, status: "Published", topics: ["access"], title: "Feature models pour l’acquisition des préférences d’un utilisateur en situation de déficience visuelle",
      authors: "A. Waffo Kouhoué, M. Huchard, T. Bouétou Bouétou", venue: "CIEL 2017, Montpellier", link: "https://hal.science/lirmm-01583197/", data: "" },
    { year: 2016, status: "Published", topics: ["access"], title: "État de l’art des méthodes d’adaptation des pages Web en situation de handicap visuel",
      authors: "Y. Bonavero, M. Huchard, M. Meynard, A. Waffo Kouhoué", venue: "Conférence Handicap 2016, Paris (poster), 187-192", link: "https://hal.science/lirmm-01330727", data: "" },
    { year: 2020, status: "Software", topics: ["access"], title: "Enhanced Web Page Adaptation",
      authors: "Y. Bonavero, A. Waffo, M. Meynard, E. Bourreau, J.-C. König", venue: "CNRS and Université de Montpellier", link: "http://ewpa.lirmm.fr/", data: "" }
  ],
  // Exemple : { year: 2025, title: "...", level: "Master", student: "", link: "" }
  supervision: [
    { year: 2025, title: "Design of an online child protection application using AI", level: "Parental control and ethics", student: "", link: "" },
    { year: 2024, title: "Vulnerability management of information systems for national social funds", level: "Security and risk", student: "", link: "" },
    { year: 2024, title: "Authentication systems for the visually impaired (banknote detection)", level: "Inclusion", student: "", link: "" }
  ],
  // Actualités. Exemple : { date: "2027-01-15", text: "New article submitted to ..." }
  news: [
    { date: "2026-12", text: "CIFAR and Neuromatch Neuroscience of Consciousness Winter School, Cancun, Mexico." },
    { date: "2026-09", text: "DESTINY Hackathon on digital evidence synthesis for climate and health, Cape Town." },
    { date: "2026-08", text: "4th International School on Modelling and Data Analytics (ICAMMDA), FUOYE, Nigeria." }
  ]
};
