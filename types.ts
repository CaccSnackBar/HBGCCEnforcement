// Types for Enforcement Mode
export interface Match {
  rule_id: string;
  rule_title: string;
  category: string;
  definition: string;
  evidence_spans: Array<{ quote: string }>;
  recommended_action: string;
  recommended_duration_minutes: number;
  messages: {
    public: string;
    dm: string;
    mod_log: string;
  };
}

export interface OverallDecision {
  primary_severity: 'Minor' | 'Medium' | 'Severe' | 'Unknown';
  recommended_action: string;
  recommended_duration_minutes: number;
  confidence: number;
  needs_human_review: boolean;
}

export interface DecisionResponse {
  overall: OverallDecision;
  matches: Match[];
  evidence_summary: string;
}


// Types for Appeal Mode
export interface AppealDecision {
  is_punishment_justified: boolean;
  confidence: number;
  reasoning: string;
  cited_rules: Array<{
    rule_id: string;
    rule_title: string;
    explanation: string;
  }>;
  recommendation_for_player: string;
}

export interface AppealResponse {
  appeal_assessment: AppealDecision;
}
