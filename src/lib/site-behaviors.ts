import type { SiteBehavior } from "./types/behaviors";

export type BehaviorCategory = {
    category: string;
    questions: SiteBehavior[];
    isYesNo: boolean;
};

export function groupSiteBehaviors(data: readonly SiteBehavior[]): BehaviorCategory[] {
    const categories = new Map<string, Map<string, Map<string, number>>>();
    for (const item of data) {
        let questions = categories.get(item.category);
        if (!questions) categories.set(item.category, questions = new Map());
        let choices = questions.get(item.question);
        if (!choices) questions.set(item.question, choices = new Map());
        for (const response of item.responses) {
            const trimmed = response.choice.trim();
            const binary = trimmed.toLowerCase();
            const choice = binary === "yes" ? "Yes" : binary === "no" ? "No" : trimmed;
            const count = Number.isFinite(response.count) ? Math.max(0, response.count) : 0;
            choices.set(choice, (choices.get(choice) ?? 0) + count);
        }
    }
    return [...categories].map(([category, questions]) => {
        const grouped = [...questions].map(([question, choices]) => ({
            category, question,
            responses: [...choices].map(([choice, count]) => ({ choice, count })),
        }));
        return {
            category,
            questions: grouped,
            isYesNo: grouped.length > 0 && grouped.every(question => question.responses.length > 0 && question.responses.every(response => response.choice === "Yes" || response.choice === "No")),
        };
    });
}
