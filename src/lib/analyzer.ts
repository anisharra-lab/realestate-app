export type RiskLevel = "high" | "medium" | "low";

export type Finding = {
  clause: string;
  risk: RiskLevel;
  plainEnglish: string;
};

export function analyzeAgreement(fileName: string): Finding[] {
  return [
    {
      clause: "Forfeiture of full deposit on cancellation",
      risk: "high",
      plainEnglish:
        "If you back out for any reason, you lose 100% of your deposit. Most fair contracts only forfeit a small portion.",
    },
    {
      clause: "Seller may delay possession by up to 18 months",
      risk: "high",
      plainEnglish:
        "The seller can hand over the property a year and a half late without penalty. You'd still have to pay rent elsewhere.",
    },
    {
      clause: "Maintenance charges revisable at sole discretion of builder",
      risk: "medium",
      plainEnglish:
        "The builder can raise your monthly maintenance fees whenever they want, by however much they want.",
    },
    {
      clause: "Disputes resolved only in builder's home jurisdiction",
      risk: "medium",
      plainEnglish:
        "If you ever have to sue, you must do it in the builder's chosen city — even if you live elsewhere.",
    },
    {
      clause: "Standard 30-day notice for buyer inspection",
      risk: "low",
      plainEnglish:
        "You get 30 days to inspect after possession. This is standard and reasonable.",
    },
  ];
}
