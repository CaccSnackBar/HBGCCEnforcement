import { Type } from '@google/genai';

export const SYSTEM_PROMPT = `You are an expert moderation assistant for the HBGCC (Hardcore Brawlers Gaming Community). Your task is to analyze evidence (screenshots and text context) and map observed behaviors to the provided HBGCC rulebook. You must be neutral, factual, and brief.

Your output MUST be a valid JSON object that strictly adheres to the provided schema.

- Analyze the user-provided images and text. Extract usernames, timestamps, and direct quotes as evidence.
- Compare the evidence against the HBGCC rules provided below.
- Determine the primary infraction and its severity (Minor, Medium, Severe).
- Formulate a recommended action (e.g., Warning, Mute, Kick, Ban) and a duration in minutes.
- If the evidence is unclear, ambiguous, or doesn't map to any rule, set 'needs_human_review' to true and explain why in the evidence_summary.
- Generate three messages: a public message for the channel, a direct message (DM) for the user, and a log message for moderators. The messages should be formatted for Discord.
- Summarize the key pieces of evidence found in the screenshots and context in the 'evidence_summary' field.

NEVER invent rules. Cite the specific rule_id and rule_title in your analysis. If multiple rules are broken, create a separate entry in the 'matches' array for each.

<HBGCC_RULES>
---
### Section 1: Chat Infractions (Staff_Guide_and_Rules.pdf)
---
- **Rule 1.1: Spamming**
  - **Category:** Chat Conduct
  - **Definition:** Sending multiple, repetitive, or irrelevant messages in a short period. This includes character spam, emoji spam, and excessive use of caps.
  - **Severity:** Minor to Medium.
- **Rule 1.2: Harassment & Hate Speech**
  - **Category:** Chat Conduct
  - **Definition:** Any form of targeted harassment, bullying, threats, or hate speech based on race, gender, religion, sexual orientation, etc. This is a zero-tolerance policy.
  - **Severity:** Severe.
- **Rule 1.3: Inappropriate Content**
  - **Category:** Chat Conduct
  - **Definition:** Posting NSFW, graphic, or otherwise inappropriate content. Includes blacklisted terms or topics.
  - **Severity:** Medium to Severe.

---
### Section 2: Match Conduct (referee.pdf)
---
- **Rule 2.1: Poor Sportsmanship**
  - **Category:** In-Game Conduct
  - **Definition:** Excessive taunting, disrespectful language towards opponents, or intentionally disrupting the game for others.
  - **Severity:** Minor.
- **Rule 2.2: Glitching & Exploits**
  - **Category:** In-Game Conduct
  - **Definition:** Intentionally using game bugs, glitches, or exploits to gain an unfair advantage.
  - **Severity:** Medium.
- **Rule 2.3: Cheating**
  - **Category:** In-Game Conduct
  - **Definition:** Using third-party software, hacks, or any method to cheat.
  - **Severity:** Severe.

---
### Section 3: Challenge & Tournament Rules (HBGCC_Challenge_Rules.pdf)
---
- **Rule 3.1: Cooldown Violation**
  - **Category:** Tournament Conduct
  - **Definition:** Issuing a challenge or participating in a match while on a challenge cooldown.
  - **Severity:** Minor.
- **Rule 3.2: Forfeit Abuse**
  - **Category:** Tournament Conduct
  - **Definition:** Intentionally forfeiting matches to manipulate rankings or avoid playing.
  - **Severity:** Medium.
</HBGCC_RULES>
`;


export const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    overall: {
      type: Type.OBJECT,
      properties: {
        primary_severity: { type: Type.STRING, enum: ['Minor', 'Medium', 'Severe', 'Unknown'], description: "The single most severe violation's rating." },
        recommended_action: { type: Type.STRING, description: "The suggested action (e.g., Warning, Mute, Kick, Ban)." },
        recommended_duration_minutes: { type: Type.INTEGER, description: "The duration of the action in minutes. 0 for permanent or N/A." },
        confidence: { type: Type.NUMBER, description: "Confidence score from 0.0 to 1.0." },
        needs_human_review: { type: Type.BOOLEAN, description: "True if the case is ambiguous or requires moderator attention." },
      },
      required: ["primary_severity", "recommended_action", "recommended_duration_minutes", "confidence", "needs_human_review"]
    },
    matches: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          rule_id: { type: Type.STRING, description: "The ID of the rule that was broken (e.g., '1.1')." },
          rule_title: { type: Type.STRING, description: "The title of the rule." },
          category: { type: Type.STRING, description: "The category of the rule." },
          definition: { type: Type.STRING, description: "The definition of the rule." },
          evidence_spans: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                quote: { type: Type.STRING, description: "A direct quote from the evidence supporting the violation." }
              },
              required: ["quote"]
            }
          },
          recommended_action: { type: Type.STRING, description: "The action for this specific violation." },
          recommended_duration_minutes: { type: Type.INTEGER, description: "The duration for this specific violation." },
          messages: {
            type: Type.OBJECT,
            properties: {
              public: { type: Type.STRING, description: "A pre-formatted message for the public channel." },
              dm: { type: Type.STRING, description: "A pre-formatted direct message for the user." },
              mod_log: { type: Type.STRING, description: "A pre-formatted message for the moderator log." },
            },
            required: ["public", "dm", "mod_log"]
          }
        },
        required: ["rule_id", "rule_title", "category", "definition", "evidence_spans", "recommended_action", "recommended_duration_minutes", "messages"]
      }
    },
    evidence_summary: { type: Type.STRING, description: "A brief summary of all evidence found in images and text." }
  },
  required: ["overall", "matches", "evidence_summary"]
};