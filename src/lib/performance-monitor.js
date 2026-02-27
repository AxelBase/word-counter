export function estimateMemoryUsage(charCount) {
    // Rough UTF-16 estimate: 2 bytes per char minimum
    const stringBytes = charCount * 2;
    const mapOverhead = charCount * 0.1; // heuristic
    return stringBytes + mapOverhead;
}

export function classifyPerformance(charCount) {
    if (charCount < 50_000_000) return "Low";
    if (charCount < 200_000_000) return "Medium";
    if (charCount < 500_000_000) return "High";
    return "Extreme";
}