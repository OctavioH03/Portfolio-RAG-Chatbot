export interface ExperienceItem {
    company: string;
    role: string;
    period: string;
    location?: string;
    highlights: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
    {
        company: "Johnson & Johnson",
        role: "Software Engineer Intern — ERP Automation Team",
        period: "May 2025 – Aug 2025",
        highlights: [
            "Engineered a multithreaded Python automation pipeline querying Oracle databases via SQL to process and summarize 400+ enterprise OMP log files daily, deployed and scheduled on AWS infrastructure.",
            "Reduced log noise by 99% using unsupervised clustering to identify and group recurring system error patterns.",
            "Improved manual root-cause analysis significantly by generating structured Excel reports highlighting timing anomalies, clustered error patterns, and critical log entries.",
            "Optimized pipeline throughput 4x via multithreading, eliminating runtime bottlenecks across large-scale logs."
        ]
    },
    {
        company: "CSU Sacramento",
        role: "Teaching Assistant — Algorithms & Paradigms",
        period: "Aug 2025 – Dec 2025",
        highlights: [
            "Supported 44 graduate and undergraduate students, reinforcing core concepts in dynamic programming, greedy algorithms, sorting, and graph traversal.",
            "Graded graduate-level assignments with detailed feedback, helping students improve algorithm design and analysis skills."
        ]
    }
];