export const diseaseDatabase = {
  Rice: {
    "Bacterial Leaf Blight": {
      description: "A serious bacterial disease that affects rice leaves, causing yellowing and necrosis.",
      causes: [
        "Caused by Xanthomonas oryzae pv. oryzae bacteria",
        "Spreads through contaminated water and tools",
        "High humidity and warm temperatures favor infection",
        "Enters through leaf wounds and natural openings",
      ],
      cureOrganic: [
        "Use copper-based fungicides as preventive sprays",
        "Apply bacterial antagonists like Trichoderma",
        "Practice crop rotation with non-host crops",
        "Use resistant rice varieties when available",
        "Maintain field sanitation by removing infected plants",
      ],
      cureChemica: [
        "Spray streptomycin-based antibiotics",
        "Use Kasugamycin at recommended dosage",
        "Apply Bismerthiazol for systemic control",
        "Combine with copper oxychloride for better results",
        "Follow 10-14 day spray intervals",
      ],
      preventiveMeasures: [
        "Use certified disease-free seeds",
        "Avoid overhead irrigation to reduce humidity",
        "Practice proper field drainage",
        "Remove weeds that may harbor the bacteria",
        "Clean and disinfect agricultural tools",
        "Use windbreaks to reduce water splash",
      ],
    },
    "Brown Spot": {
      description: "A fungal disease characterized by brown spots on rice leaves and panicles.",
      causes: [
        "Caused by Cochliobolus miyabeanus fungus",
        "Thrives in humid conditions with moderate temperatures",
        "Spreads through spores via wind and water",
        "Affects stressed plants more severely",
      ],
      cureOrganic: [
        "Apply neem oil spray every 7-10 days",
        "Use sulphur dust on affected areas",
        "Spray Bacillus subtilis as biocontrol agent",
        "Remove and burn infected plant debris",
        "Improve air circulation in the field",
      ],
      cureChemica: [
        "Apply Propiconazole fungicide",
        "Use Carbendazim spray at recommended rate",
        "Alternate with Mancozeb for resistance prevention",
        "Apply at first sign of disease appearance",
        "Repeat spray every 10-14 days if necessary",
      ],
      preventiveMeasures: [
        "Use tolerant/resistant rice varieties",
        "Maintain balanced nitrogen fertilization",
        "Ensure proper spacing for air circulation",
        "Collect and destroy infected crop residue",
        "Rotate with non-host crops",
        "Monitor field regularly for early detection",
      ],
    },
    "Leaf Smut": {
      description: "A fungal disease that produces dark powdery masses on rice leaves.",
      causes: [
        "Caused by Entyloma oryzae fungus",
        "Develops in cool, moist weather conditions",
        "Spreads through air-borne spores",
        "More common in flooded rice fields",
      ],
      cureOrganic: [
        "Apply potassium bicarbonate spray",
        "Use sulfur dust for control",
        "Remove and destroy infected leaves",
        "Improve field drainage to reduce moisture",
        "Apply Trichoderma harzianum suspension",
      ],
      cureChemica: [
        "Spray Mancozeb fungicide",
        "Use Penconazole for systemic control",
        "Apply Hexaconazole if smut is severe",
        "Combine spray with adhesive agents",
        "Spray at early panicle emergence stage",
      ],
      preventiveMeasures: [
        "Select disease-resistant varieties",
        "Avoid excessive nitrogen application",
        "Reduce field moisture through proper drainage",
        "Destroy infected plant material",
        "Clean equipment between fields",
        "Practice crop rotation",
      ],
    },
    Healthy: {
      description: "Your rice plant appears to be in good health with no visible disease symptoms.",
      causes: [],
      cureOrganic: [],
      cureChemica: [],
      preventiveMeasures: [
        "Continue regular monitoring for early disease detection",
        "Maintain balanced fertilization schedule",
        "Ensure proper water management",
        "Keep field clean and weed-free",
        "Use certified seeds for next planting",
      ],
    },
  },
  Potato: {
    "Early Blight": {
      description: "A fungal disease causing brown circular spots with concentric rings on lower leaves.",
      causes: [
        "Caused by Alternaria solani fungus",
        "Spreads rapidly in warm, wet weather",
        "Spores spread through water splash and wind",
        "Overwinters on infected plant debris",
      ],
      cureOrganic: [
        "Remove infected lower leaves immediately",
        "Apply Bacillus subtilis biofungicide",
        "Spray copper hydroxide on affected plants",
        "Use neem oil for early stage infection",
        "Maintain proper plant spacing for air flow",
      ],
      cureChemica: [
        "Apply Mancozeb fungicide weekly",
        "Use Chlorothalonil for preventive sprays",
        "Apply Propiconazole at disease onset",
        "Alternate fungicides to prevent resistance",
        "Start spraying when plants are 6 inches tall",
      ],
      preventiveMeasures: [
        "Use certified disease-free seed potatoes",
        "Plant resistant varieties",
        "Provide adequate spacing between plants",
        "Water at soil level, avoid wetting foliage",
        "Remove and destroy infected leaves and stems",
        "Till soil after harvest to bury debris",
      ],
    },
    "Late Blight": {
      description: "A serious fungal disease causing water-soaked spots on leaves and tubers.",
      causes: [
        "Caused by Phytophthora infestans oomycete",
        "Thrives in cool, wet weather conditions",
        "Spreads rapidly through sporangia and zoospores",
        "Can destroy entire crop in 1-2 weeks",
      ],
      cureOrganic: [
        "Apply Bacillus subtilis suspension",
        "Use copper sulfate or Bordeaux mixture spray",
        "Remove and burn infected plant material",
        "Spray potassium permanganate solution",
        "Ensure excellent field drainage",
      ],
      cureChemica: [
        "Apply Metalaxyl + Mancozeb systemic fungicide",
        "Use Azoxystrobin for rapid disease control",
        "Spray Cymoxanil + Famoxadone combination",
        "Apply every 7-10 days during wet weather",
        "Follow resistance management practices",
      ],
      preventiveMeasures: [
        "Use late blight resistant potato varieties",
        "Plant disease-free seed potatoes",
        "Avoid planting in high-risk areas",
        "Maintain good air circulation",
        "Practice strict field sanitation",
        "Destroy cull piles to prevent inoculum source",
      ],
    },
    Healthy: {
      description: "Your potato plant shows no signs of disease and appears to be growing well.",
      causes: [],
      cureOrganic: [],
      cureChemica: [],
      preventiveMeasures: [
        "Continue regular field monitoring",
        "Maintain consistent watering schedule",
        "Apply balanced fertilizer as needed",
        "Keep field weed-free",
        "Prepare quality seed potatoes for next season",
        "Store harvested potatoes in cool, dry conditions",
      ],
    },
  },
}

export function getDiseaseInfo(crop: "Rice" | "Potato", disease: string) {
  const cropDiseases = diseaseDatabase[crop]
  return cropDiseases[disease as keyof typeof cropDiseases] || null
}
