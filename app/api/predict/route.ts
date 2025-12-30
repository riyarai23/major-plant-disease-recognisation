import { type NextRequest, NextResponse } from "next/server"
import { getDiseaseInfo } from "@/lib/disease-data"

// Mock ML model predictions - in production, integrate with actual ML model
const mockPredictions = [
  {
    cropName: "Rice" as const,
    diseaseName: "Bacterial Leaf Blight",
    healthStatus: "Diseased" as const,
    accuracy: 89,
  },
  {
    cropName: "Rice" as const,
    diseaseName: "Brown Spot",
    healthStatus: "Diseased" as const,
    accuracy: 85,
  },
  {
    cropName: "Rice" as const,
    diseaseName: "Leaf Smut",
    healthStatus: "Diseased" as const,
    accuracy: 82,
  },
  {
    cropName: "Rice" as const,
    diseaseName: "Healthy",
    healthStatus: "Healthy" as const,
    accuracy: 94,
  },
  {
    cropName: "Potato" as const,
    diseaseName: "Early Blight",
    healthStatus: "Diseased" as const,
    accuracy: 87,
  },
  {
    cropName: "Potato" as const,
    diseaseName: "Late Blight",
    healthStatus: "Diseased" as const,
    accuracy: 91,
  },
  {
    cropName: "Potato" as const,
    diseaseName: "Healthy",
    healthStatus: "Healthy" as const,
    accuracy: 93,
  },
]

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get("image") as File

    if (!file) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 })
    }

    // Simulate ML processing delay
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock prediction selection (in production, use actual ML model)
    const prediction = mockPredictions[Math.floor(Math.random() * mockPredictions.length)]

    // Convert image to base64 for preview
    const buffer = await file.arrayBuffer()
    const base64 = Buffer.from(buffer).toString("base64")
    const imagePreview = `data:${file.type};base64,${base64}`

    // Get disease information
    const diseaseInfo = getDiseaseInfo(prediction.cropName, prediction.diseaseName)

    return NextResponse.json({
      cropName: prediction.cropName,
      diseaseName: prediction.diseaseName,
      healthStatus: prediction.healthStatus,
      accuracy: prediction.accuracy,
      imagePreview,
      diseaseInfo,
    })
  } catch (error) {
    console.error("Prediction error:", error)
    return NextResponse.json({ error: "Failed to process image" }, { status: 500 })
  }
}
