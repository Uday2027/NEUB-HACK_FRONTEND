// @/lib/vaccine-data.ts

export interface VaccineRecommendation {
  vaccine: string;
  disease: string;
  doses: string;
  age: string;
  route: string;
  priority: "high" | "medium" | "low";
}

export function getVaccineRecommendations(
  age: number
): VaccineRecommendation[] {
  // Infant (0-12 months)
  if (age < 1) {
    return [
      {
        vaccine: "BCG",
        disease: "Tuberculosis",
        doses: "1",
        age: "At birth",
        route: "Intradermal",
        priority: "high",
      },
      {
        vaccine: "Pentavalent (DPT-HepB-Hib)",
        disease: "Diphtheria, Pertussis, Tetanus, Hepatitis B, Hib",
        doses: "3",
        age: "6, 10, 14 weeks",
        route: "Intramuscular",
        priority: "high",
      },
      {
        vaccine: "PCV (Pneumococcal)",
        disease: "Pneumococcal Pneumonia",
        doses: "3",
        age: "6, 10, 14 weeks",
        route: "Intramuscular",
        priority: "high",
      },
      {
        vaccine: "OPV (Oral Polio)",
        disease: "Poliomyelitis",
        doses: "4",
        age: "Birth, 6, 10, 14 weeks",
        route: "Oral",
        priority: "high",
      },
      {
        vaccine: "IPV (Injectable Polio)",
        disease: "Poliomyelitis",
        doses: "2",
        age: "6, 14 weeks",
        route: "Intramuscular",
        priority: "high",
      },
      {
        vaccine: "MR (Measles-Rubella)",
        disease: "Measles & Rubella",
        doses: "1",
        age: "9 months",
        route: "Subcutaneous",
        priority: "high",
      },
    ];
  }

  // Toddler (1-5 years)
  if (age >= 1 && age < 5) {
    return [
      {
        vaccine: "Measles",
        disease: "Measles",
        doses: "1",
        age: "15 months",
        route: "Subcutaneous",
        priority: "high",
      },
      {
        vaccine: "Typhoid (TCV)",
        disease: "Typhoid Fever",
        doses: "1",
        age: "9 months - 15 years",
        route: "Intramuscular",
        priority: "high",
      },
      {
        vaccine: "Chickenpox (Varicella)",
        disease: "Chickenpox",
        doses: "2",
        age: "12-15 months, 4-5 years",
        route: "Subcutaneous",
        priority: "medium",
      },
      {
        vaccine: "Hepatitis A",
        disease: "Hepatitis A",
        doses: "2",
        age: "12, 18 months",
        route: "Intramuscular",
        priority: "medium",
      },
    ];
  }

  // School Age (5-15 years)
  if (age >= 5 && age < 15) {
    return [
      {
        vaccine: "Typhoid (TCV)",
        disease: "Typhoid Fever",
        doses: "1",
        age: "9 months - 15 years (booster every 2-3 years)",
        route: "Intramuscular",
        priority: "high",
      },
      {
        vaccine: "HPV (Human Papillomavirus)",
        disease: "Cervical Cancer, HPV",
        doses: "2-3",
        age: "9-14 years (girls)",
        route: "Intramuscular",
        priority: "medium",
      },
      {
        vaccine: "Tdap Booster",
        disease: "Tetanus, Diphtheria, Pertussis",
        doses: "1",
        age: "11-12 years",
        route: "Intramuscular",
        priority: "medium",
      },
    ];
  }

  // Adolescent & Adult (15-49 years)
  if (age >= 15 && age < 50) {
    return [
      {
        vaccine: "TT (Tetanus Toxoid)",
        disease: "Tetanus",
        doses: "5",
        age: "15+ years (for women of childbearing age)",
        route: "Intramuscular",
        priority: "high",
      },
      {
        vaccine: "MR (Measles-Rubella)",
        disease: "Measles & Rubella",
        doses: "1",
        age: "15 years (with TT-1)",
        route: "Subcutaneous",
        priority: "medium",
      },
      {
        vaccine: "Influenza (Seasonal Flu)",
        disease: "Influenza",
        doses: "1 (Annual)",
        age: "Adults, especially high-risk",
        route: "Intramuscular",
        priority: "medium",
      },
      {
        vaccine: "Hepatitis B",
        disease: "Hepatitis B",
        doses: "3",
        age: "Adults (if not vaccinated)",
        route: "Intramuscular",
        priority: "medium",
      },
      {
        vaccine: "COVID-19",
        disease: "COVID-19",
        doses: "2-3 + Boosters",
        age: "18+ years",
        route: "Intramuscular",
        priority: "high",
      },
    ];
  }

  // Adults 50+ years
  if (age >= 50) {
    return [
      {
        vaccine: "Influenza (Seasonal Flu)",
        disease: "Influenza",
        doses: "1 (Annual)",
        age: "50+ years",
        route: "Intramuscular",
        priority: "high",
      },
      {
        vaccine: "Pneumococcal (PPSV23)",
        disease: "Pneumococcal Disease",
        doses: "1-2",
        age: "65+ years",
        route: "Intramuscular",
        priority: "high",
      },
      {
        vaccine: "Shingles (Zoster)",
        disease: "Shingles",
        doses: "2",
        age: "50+ years",
        route: "Subcutaneous",
        priority: "medium",
      },
      {
        vaccine: "Tdap Booster",
        disease: "Tetanus, Diphtheria, Pertussis",
        doses: "1 (every 10 years)",
        age: "All adults",
        route: "Intramuscular",
        priority: "medium",
      },
      {
        vaccine: "COVID-19",
        disease: "COVID-19",
        doses: "2-3 + Boosters",
        age: "All adults",
        route: "Intramuscular",
        priority: "high",
      },
    ];
  }

  return [];
}
