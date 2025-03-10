"use client";

import { useEffect, useState } from "react";
import { getIndustryInsights } from "@/actions/dashboard";
import DashboardView from "@/components/dashboard-view";
import { BarLoader } from "react-spinners";
import { JsonValue } from "@prisma/client/runtime/library";
import { usePathname } from "next/navigation";

interface IndustryInsight {
    id: string;
    industry: string;
    salaryRanges: JsonValue[];
    growthRate: number;
    demandLevel: string;
    topSkills: string[];
    marketOutlook: string;
    keyTrends: string[];
    recommendedSkills: string[];
    lastUpdated: Date;  // ISO date string
    nextUpdate: Date;   // ISO date string
}

export default function DashboardData() {
    const [insights, setInsights] = useState<IndustryInsight | null>(null);
    const [loading, setLoading] = useState(true);
    const pathname = usePathname(); // Get current route

    const fetchData = async () => {
        setLoading(true);
        try {
            console.log("DASHABOARD PAGE REVISIT")
            const data = await getIndustryInsights();
            setInsights(data);
        } catch (error) {
            console.error("Failed to fetch insights:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (pathname === "/dashboard") {
            fetchData();
        }
    }, [pathname]);

    if (loading) {
        return <BarLoader className="mt-4" width={"100%"} color="gray" />;
    }

    if (!insights) {
        return <p className="text-center text-gray-500">No insights available.</p>;
    }

    return <DashboardView insights={insights} />;
}
