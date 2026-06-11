export const resume = {
  name: "Chirukuri Thanmai",
  initials: "CT",
  title: "Data Analyst",
  subtitle: "Power BI · Python · Machine Learning · SQL",
  tagline: "Transforming raw data into decisions that matter.",
  location: "Hyderabad, India",
  email: "thanmaichirukuri@gmail.com",
  phone: "+91 99899 12659",
  whatsapp: "919989912659",

  about: `Motivated and passionate Data Analyst skilled in Power BI, Python, Machine Learning and SQL.
Experienced in transforming raw data into meaningful insights through visualization, reporting,
and statistical analysis. I bridge the gap between complex datasets and strategic decision-making.`,

  summary: [
    "Skilled in Python and SQL for data analysis, cleaning, and automation.",
    "Strong understanding of data preprocessing, feature engineering, and visualization.",
    "Proficient with Pandas, NumPy, Matplotlib, and Seaborn.",
    "Knowledgeable in statistical modeling and business analytics techniques.",
  ],

  skills: [
    { category: "Languages",        color: "#2dd4bf", items: ["Python", "SQL"] },
    { category: "Visualization",    color: "#818cf8", items: ["Power BI", "Matplotlib", "Seaborn"] },
    { category: "Machine Learning", color: "#f472b6", items: ["Scikit-learn", "Logistic Regression", "Random Forest"] },
    { category: "Libraries",        color: "#38bdf8", items: ["Pandas", "NumPy"] },
    { category: "Database",         color: "#fb923c", items: ["MySQL"] },
    { category: "Tools",            color: "#a3e635", items: ["Jupyter", "Google Colab", "Power BI", "GitHub"] },
  ],

  experience: [
    {
      role: "Associate Engineer",
      company: "3i Infotech",
      period: "2026 - Present",
      location: "India",
      type: "Full-time",
      points: [
        "Designed interactive Power BI dashboards and reports to track key business metrics and performance indicators.",
        "Performed data modeling, transformation, and cleansing using Power Query and SQL to improve reporting accuracy.",
        "Developed machine learning models using Python for predictive analytics and business forecasting.",
        "Collaborated with stakeholders to translate business requirements into data-driven insights and visualizations.",
      ],
    },
    {
      role: "Junior Associate",
      company: "Trysol Global Services",
      period: "2025 - 2026",
      location: "India",
      type: "Full-time",
      points: [
        "Analyzed large datasets using SQL and Python to identify trends, patterns, and business opportunities.",
        "Built automated reporting solutions in Power BI, reducing manual reporting efforts and improving efficiency.",
        "Applied data preprocessing and feature engineering techniques to support machine learning initiatives.",
        "Created data visualizations and performance reports to assist management in strategic decision-making.",
      ],
    },
  ],

  projects: [
    {
      title: "Power BI Sales Dashboard",
      emoji: "📊",
      accent: "#818cf8",
      description:
        "Interactive dashboard visualizing regional & product-wise sales performance with real-time tracking across multiple data sources.",
      highlights: [
        "Applied DAX functions to calculate KPIs: revenue growth, profit margin, sales trends.",
        "Connected Excel & SQL data sources for real-time data tracking.",
        "Used slicers and filters to enhance interactivity and decision-making.",
      ],
      tags: ["Power BI", "DAX", "SQL", "Excel"],
    },
    {
      title: "Hypertension & Sleep Disorder Predictor",
      emoji: "🏥",
      accent: "#2dd4bf",
      description:
        "Predictive analytics model for dual-risk assessment of hypertension and sleep disorders using lifestyle parameters.",
      highlights: [
        "Logistic Regression & Random Forest for dual-risk prediction scoring.",
        "Proprietary feature engineering including BP extraction from raw data.",
        "Trained on lifestyle parameters for real-world applicability.",
      ],
      tags: ["Python", "Scikit-learn", "ML", "Pandas"],
    },
    {
      title: "Mental Health Assessment Model",
      emoji: "🧠",
      accent: "#f472b6",
      description:
        "ML-powered system predicting mental health conditions using lifestyle, demographic, and psychological data patterns.",
      highlights: [
        "Multiple ML algorithms with accuracy, precision, recall & F1-score evaluation.",
        "Identified key risk factors from lifestyle and demographic data.",
        "Comprehensive model benchmarking and performance analysis.",
      ],
      tags: ["Python", "ML", "Data Analysis", "Scikit-learn"],
    },
  ],

  education: [
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Lovely Professional University",
      period: "2022 – 2025",
      score: "8.0 CGPA",
      icon: "🎓",
    },
    {
      degree: "Intermediate",
      institution: "Vectra Medit Academy Jr. College",
      period: "2019 – 2021",
      score: "80.8%",
      icon: "📚",
    },
    {
      degree: "School (SSC)",
      institution: "Sri Chaitanya Techno School",
      period: "2019",
      score: "8.3 CGPA",
      icon: "🏫",
    },
  ],
}
