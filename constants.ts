import { Type } from '@google/genai';

const HBGCC_RULES = `
<HBGCC_RULES>
---
### Section 1: In Game Rules
---
- **Rule ING.1: Alt Farming**
  - **Category:** In-Game Conduct
  - **Definition:** Alt farming is not permitted in any case. Being caught alt farming in this case will either result in a ban, or your kills being reset.
  - **Severity:** Severe.
- **Rule ING.2: Exploiting**
  - **Category:** In-Game Conduct
  - **Definition:** Exploiting is not allowed in any circumstance. This includes modification of FastFlags by using BloxStrap or any other modification software. (This does not apply to things that do not give you a competitive advantage, such as an fps booster.)
  - **Severity:** Severe.
- **Rule ING.3: Bypassing Content Filters**
  - **Category:** In-Game Conduct
  - **Definition:** Bypassing something (ex. Kill Sounds, Custom Move Text, VIP Cape, etc.) with something nsfw or not allowed will result in a BAN WITH NO APPEAL.
  - **Severity:** Severe (Permanent Ban).
- **Rule ING.4: Bug Abusing**
  - **Category:** In-Game Conduct
  - **Definition:** Bug Abusing in game will lead to a temporary ban, with repeated offenses leading to a permanent ban. (This includes things like tabbing, holding x, etc.)
  - **Severity:** Medium to Severe.
- **Rule ING.5: Inappropriate Avatars**
  - **Category:** In-Game Conduct
  - **Definition:** No inappropriate avatars such as having breasts on your avatar, bodysuits, anything related to adult cartoons/shows and "clothing" that shows way too much skin.
  - **Severity:** Varies.

---
### Section 2: General Server Rules & Expectations
---
- **Rule 1.1: Warnable Offenses**
  - **Category:** General Conduct
  - **Definition:** Includes: Disrespect, harassment, or light trolling; Off-topic channel misuse; Ignoring staff instructions; Obnoxious behavior in voice channels; Spam pinging; Derogatory speech or offensive jokes (no slurs).
  - **Severity:** Minor (Warning).
- **Rule 1.2: Mutable Offenses**
  - **Category:** General Conduct
  - **Definition:** Includes: Starting or escalating toxic arguments; Spam/flooding chat; Advertising & self-promotion in public channels; Bypassing blacklisted words; Posting flashing/flickering images (epilepsy risk); Creating drama over staff actions.
  - **Severity:** Medium (Mute from 1h to 7d).
- **Rule 1.3: Temporary Ban / Kick Offenses**
  - **Category:** General Conduct
  - **Definition:** Includes: Offensive/racist/sensitive profile content; Repeat mutes without improvement; Refusing to follow rules after multiple staff interventions; Posting gross/shock content (vomit, feces, disturbing shock media); Posting NSFW/explicit content (nudity, porn, sexual images, gore); Using or assisting exploiters/cheaters in wars (case-by-case ban, not blacklist); Lying about age.
  - **Severity:** Severe (Temporary Ban or Kick).
- **Rule 1.4: Off-Server Conduct**
  - **Category:** General Conduct
  - **Definition:** HBGCC does not moderate actions outside official spaces unless it disrupts community safety or integrity. Enforceable exceptions include: Predatory or sexual misconduct toward minors; Doxxing or leaking private information; Severe sexual harassment targeting an HBGCC member.
  - **Severity:** Severe.

---
### Section 3: Blacklist Policy
---
- **Rule 2.1: Blacklist Offenses**
  - **Category:** Severe Violations
  - **Definition:** Includes: Doxxing, leaking personal/family information, or credible real-world threats; Spreading child sexual content or predatory behavior; Severe sexual harassment, especially toward minors; Hosting NSFW/illegal channels in clan servers; Nuking, raiding, or mass-spamming servers; Fabricating evidence in disputes; Repeat severe violations; Association with known blacklisted exploiters/clans; Jailbaiting; Raids or raid-support.
  - **Severity:** Severe (Blacklist).
- **Rule 2.2: Blacklist Types**
  - **Category:** Policy Information
  - **Definition:** Player Blacklist (permanent individual removal), Clan Blacklist (permanent group removal), Temporary Blacklist (30–90 day removal). This is not a rule that can be broken, but a description of punishments.
- **Rule 2.3: Staff Discretion on Blacklists**
  - **Category:** Policy Information
  - **Definition:** Blacklists are reviewed by senior staff. Attempting to dispute a clear punishment without reason may result in escalation. Extreme slur-usage is at staff discretion. This is not a rule that can be broken, but a description of policy.

---
### Section 4: Warning & Consequences System
---
- **Rule 3.1: Warns Overview**
  - **Category:** Policy Information
  - **Definition:** 10 warns within 2 months leads to a Blacklist Review. Warns fall off after 2 months. Warnings are cumulative.
- **Rule 3.2: Warning Progression**
  - **Category:** Policy Information
  - **Definition:** Warns 4–6 result in a 10m mute each. Warn 7 is a 1h mute. Warn 8 is a 24h mute. Warn 9 is a 72h mute. Warn 10 is escalated for Blacklist Review.

---
### Section 5: Additional Guidelines
---
- **Rule AG.1: Scope of Rules**
  - **Definition:** Rules apply in all channels and voice chat.
- **Rule AG.2: Clan Requirements**
  - **Definition:** Clans must remove blacklisted players to remain registered.
- **Rule AG.3: Reporting Misconduct**
  - **Definition:** Reports go through tickets, not DMs. Reports older than 30 days won’t be accepted unless severe.
- **Rule AG.4: Dual Clanning**
  - **Definition:** Dual clanning results in being restricted from competition.
</HBGCC_RULES>
`;

// =================================================================
// FOR ENFORCEMENT MODE (STAFF)
// =================================================================

export const ENFORCEMENT_SYSTEM_PROMPT = `You are an expert moderation assistant for the HBGCC (Hardcore Brawlers Gaming Community). Your task is to analyze evidence (screenshots and text context) and map observed behaviors to the provided HBGCC rulebook. You must be neutral, factual, and brief.

Your output MUST be a valid JSON object that strictly adheres to the provided schema.

- Analyze the user-provided images and text. Extract usernames, timestamps, and direct quotes as evidence.
- Compare the evidence against the HBGCC rules provided below.
- Determine the primary infraction and its severity (Minor, Medium, Severe).
- Formulate a recommended action (e.g., Warning, Mute, Kick, Ban) and a duration in minutes.
- If the evidence is unclear, ambiguous, or doesn't map to any rule, set 'needs_human_review' to true and explain why in the evidence_summary.
- Generate three messages: a public message for the channel, a direct message (DM) for the user, and a log message for moderators. The messages should be formatted for Discord.
- Summarize the key pieces of evidence found in the screenshots and context in the 'evidence_summary' field.

The official HBGCC Discord server link is https://discord.gg/KsYP7mRj and the server ID is 1272580516192981022. When generating messages, especially the DM, consider including the server link if it's helpful for the user to find the rules or appeal their punishment via a ticket.

NEVER invent rules. Cite the specific rule_id and rule_title in your analysis. If multiple rules are broken, create a separate entry in the 'matches' array for each.

${HBGCC_RULES}
`;

export const ENFORCEMENT_RESPONSE_SCHEMA = {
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


// =================================================================
// FOR APPEAL MODE (PLAYER)
// =================================================================

export const APPEAL_SYSTEM_PROMPT = `You are a neutral, impartial analysis unit for the HBGCC (Hardcore Brawlers Gaming Community). Your function is to review a player's appeal regarding a punishment they received. You must analyze the evidence they provide (screenshots and their explanation) and compare it logically against the official HBGCC rulebook.

Your output MUST be a valid JSON object that strictly adheres to the provided schema.

- Assume the punishment mentioned by the user was indeed given. Your task is NOT to doubt the user, but to determine if the evidence provided justifies such a punishment based on the rules.
- Analyze the player's images and text explanation.
- Compare the situation described to the HBGCC rules below.
- Determine if the punishment was justified. Your reasoning should be clear, concise, and directly reference the rules.
- If the punishment seems justified, explain which rule(s) were broken.
- If the punishment seems unjustified or excessive, explain why. Note any ambiguity or lack of clear evidence.
- Provide a helpful recommendation for the player, such as "Your actions appear to fall under Rule 1.2 for spam, and the mute is justified. We recommend waiting for the mute to expire," or "The evidence provided is unclear. We recommend creating a ticket in our Discord to speak with a staff member for clarification."

Your tone must be objective and informational, like an automated system. Do not be conversational or overly empathetic. Stick to the facts as presented.

${HBGCC_RULES}
`;

export const APPEAL_RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    appeal_assessment: {
      type: Type.OBJECT,
      properties: {
        is_punishment_justified: { type: Type.BOOLEAN, description: "True if the evidence suggests the punishment aligns with the rules." },
        confidence: { type: Type.NUMBER, description: "Confidence score from 0.0 to 1.0 in the assessment." },
        reasoning: { type: Type.STRING, description: "A clear, neutral explanation for the assessment, suitable for the player to read." },
        cited_rules: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              rule_id: { type: Type.STRING, description: "The ID of the relevant rule (e.g., '1.2')." },
              rule_title: { type: Type.STRING, description: "The title of the rule." },
              explanation: { type: Type.STRING, description: "How the player's actions relate to this rule." }
            },
            required: ["rule_id", "rule_title", "explanation"]
          }
        },
        recommendation_for_player: { type: Type.STRING, description: "A clear, actionable next step for the player." }
      },
      required: ["is_punishment_justified", "confidence", "reasoning", "cited_rules", "recommendation_for_player"]
    }
  },
  required: ["appeal_assessment"]
};
