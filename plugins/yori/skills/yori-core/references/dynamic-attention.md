# Dynamic Attention

Attention records are Personal Cortex `Concern` Nodes with typed `attention` state. Their category can be interest, motivation, goal, relationship, commitment, concern, or pursuit. Each records status, durable importance (0–1), why it matters, evidence kind, and whether significance was reported or inferred. Preserve uncertainty with confidence and provenance. Do not infer that encountered information became an interest or commitment.

Use `active`, `paused`, `retired`, or `merged` status. Update a Concern through validated `learn_cortex` writes. Combine by preserving evidence and links on the resulting Concern, then mark replaced concerns merged; retirement is not deletion. Keep 3C and Shared Cortexes outside this system.

## Timing and unfinished pursuits

Importance is enduring significance. Timing fields add temporary retrieval urgency only; they do not define truth or require Yori to mention or act on a Concern.

- For a one-time deadline, use `deadline_at` with an explicit timezone offset.
- For a recurring commitment, use `schedule` with an IANA `timezone`, distinct ISO weekdays (1=Monday through 7=Sunday), local `due_time` (`HH:MM`), and an evidence-based `completion_condition`. Optional `starts_on` and `ends_on` bound the schedule.
- `attention_window_minutes` (1–10080) sets how early urgency begins; `late_window_minutes` (0–10080) sets its optional grace period. `urgency_weight` (0–1) scales timing urgency without changing importance.
- `ready_after`, `salient_until`, and `blocked_reason` can limit consideration. `group_id` groups related Concerns so one pursuit does not crowd out unrelated ones.
- Record cycle completion in `completion` with the local deadline `cycle_id` and concise evidence. Keep the latest confirmed cycle; an intention or queued action is not completion. Retain useful history and revise the Concern only when evidence warrants it.

Active Concern selection is bounded: at most four distinct cues are considered independently of the query, and up to two attention-derived memories can enter the existing context. Ordinary relevant retrieval remains available and can take priority. A bounded miss does not prove a concern or memory is absent.

## Migration and rollback

The old Skill `operating_definition.attention` is a read-only migration source; new runtime selection does not use it. Call `preview_attention_migration` to inspect proposed Concern records and links; it performs no writes. Save each accepted Concern and its reviewed links through validated `learn_cortex`, verify the receipts, and leave the original Skill setting intact until the migrated records are confirmed. Do not invent a reason that the old cue did not record; label that interpretation inferred. Skip legacy `self_anchor` nominations to preserve the 3C boundary.

Rollback changes the runtime selector, not memory: keep migrated Concern Nodes and the old Skill source so no information is lost. Never delete the legacy source as part of package installation.
