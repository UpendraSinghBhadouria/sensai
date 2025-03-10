import { BrainCircuit, Briefcase, LineChart, LucideIcon, ScrollText } from "lucide-react";

interface IFeature {
    icon: LucideIcon;
    title: string;
    description: string;
}

export const features: IFeature[] = [
    {
        icon: BrainCircuit,
        title: "AI-Powered Career Guidance",
        description: "Get personalized career advice and insights powered by advanced AI technology.",
    },
    {
        icon: Briefcase,
        title: "Interview Preparation",
        description: "Practice with role-specific questions and get instant feedback to improve your performance.",
    },
    {
        icon: LineChart,
        title: "Industry Insights",
        description: "Stay ahead with real-time industry trends, salary data, and market analysis.",
    },
    {
        icon: ScrollText,
        title: "Smart Resume Creation",
        description: "Generate ATS-optimized resumes with AI assistance.",
    },
];
