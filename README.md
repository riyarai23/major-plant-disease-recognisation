# Plant Disease Detection

A modern web application for detecting plant diseases using machine learning. This Next.js-based application allows users to upload images of plants and receive AI-powered analysis identifying crop types, disease status, and detailed treatment recommendations.

## Features

- 🌾 Multi-Crop Support: Detect diseases in Rice and Potato crops
- 🎯 Disease Classification: Identify specific plant diseases with confidence scores
- 📊 Health Status Detection: Determine if plants are healthy or diseased
- 📋 Detailed Disease Information: 
  - Disease description and causes
  - Organic and chemical treatment options
  - Preventive measures
- 🖼️ Image Preview: See uploaded images alongside analysis results
- 🌓 Dark Mode Support: Theme switcher for comfortable viewing
- ⚡ Fast & Responsive: Built with Next.js 16 for optimal performance
- 🎨 Modern UI: Radix UI components with Tailwind CSS styling

## Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **UI Components**: Radix UI
- **Styling**: Tailwind CSS & PostCSS
- **Form Handling**: React Hook Form
- **Validation**: Zod
- **Icons**: Lucide React
- **Theme**: Next Themes
- **Analytics**: Vercel Analytics

## Project Structure

```
plant-disease-detection/
├── app/                           # Next.js app directory
│   ├── layout.tsx                # Root layout with theme provider
│   ├── page.tsx                  # Main home page
│   ├── globals.css               # Global styles
│   └── api/
│       └── predict/
│           └── route.ts          # ML prediction API endpoint
├── components/                    # React components
│   ├── header.tsx                # Application header
│   ├── file-upload-zone.tsx      # File upload interface
│   ├── detection-result.tsx      # Results display
│   ├── loading-state.tsx         # Loading indicator
│   ├── theme-provider.tsx        # Theme configuration
│   └── ui/                       # Radix UI components
├── hooks/                         # Custom React hooks
│   ├── use-mobile.ts             # Mobile breakpoint detection
│   └── use-toast.ts              # Toast notifications
├── lib/                           # Utility functions
│   ├── disease-data.ts           # Disease information database
│   └── utils.ts                  # Helper utilities
└── public/                        # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd plant-disease-detection
```

2. Install dependencies:
```bash
pnpm install
```

### Development

Run the development server:
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Building for Production

```bash
pnpm build
pnpm start
```

## API Reference

### POST `/api/predict`

Analyzes a plant image and returns disease prediction results.

**Request:**
- Content-Type: `multipart/form-data`
- Body: `image` (File)

**Response:**
```typescript
{
  cropName: "Rice" | "Potato",
  diseaseName: string,
  healthStatus: "Healthy" | "Diseased",
  accuracy: number,
  imagePreview: string,
  diseaseInfo?: {
    description: string,
    causes: string[],
    cureOrganic: string[],
    cureChemica: string[],
    preventiveMeasures: string[]
  }
}
```

## Usage

1. **Upload Image**: Click the upload zone or drag-and-drop a plant image
2. **Wait for Analysis**: The application processes the image with the ML model
3. **View Results**: See the detection results with disease information and recommendations
4. **Take Action**: Follow the provided treatment and prevention measures

## Components

- **FileUploadZone**: Handles image upload with drag-and-drop functionality
- **DetectionResult**: Displays prediction results and disease information
- **LoadingState**: Shows loading animation during analysis
- **Header**: Application header with navigation
- **ThemeProvider**: Manages light/dark theme switching

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Run production server
- `pnpm lint` - Run ESLint

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the MIT License.

## Support

For issues, questions, or suggestions, please open an issue in the repository.

---

**Note**: This application requires a backend ML model service for image prediction. Ensure the `/api/predict` endpoint is properly configured to connect to your prediction service.