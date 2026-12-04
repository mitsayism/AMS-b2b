# AI Chat action traceability audit — 2026-12-04

## Baseline

| Artifact | Current source | Result |
|---|---|---|
| UC-07 | `usecase-data.js` | Existing chart selection goal; add confirmed AI Chat entry point |
| UC-09 | `usecase-data.js` | Existing evidence exclusion/restore goal; add confirmed AI Chat entry point |
| UC-14 | `usecase-data.js` | Existing factor/ratio goal; keep human final confirmation |
| UC-23 | `usecase-data.js` | Existing text chat goal; extend with action-intent branch |
| UC-37 | `usecase-data.js` | Existing manual evidence goal already includes edit/remove before close |
| UC-38 | `usecase-data.js` | Existing manual factor goal; extend with draft/edit/exclude semantics |
| UC-42 | `usecase-data.js` | Existing step-3 re-analysis goal; link confirmed factor actions |
| Flow mapping | `screens/flow/links.js`, `screens/flow/mappings.js` | Existing nodes for UC-07/09/14/37/38/42; no dedicated AI Chat action branch |
| Business Rules | `business-rules-data.js` | Existing BR-168–176 cover chat boundaries; confirmation/draft and stale-state rules are missing |

## Requested operation classification

| Operation | Classification | Reuse target | Decision |
|---|---|---|---|
| Explain/summarize/compare/answer | `text-only` | UC-23 | No mutation, no new UC |
| Select another chart | `existing UC extension` | UC-07 | Draft + confirmation, chart dependency review |
| Exclude/restore evidence | `existing UC extension` | UC-09 | Draft + confirmation, preserve history |
| Add/edit manual evidence | `existing UC extension` | UC-37 | Existing goal already covers edit/remove; add Chat entry point |
| Add/edit/exclude/restore factor | `existing UC extension` | UC-38 and UC-14 | Draft factor, Pending first, final ratio still UC-14 |
| Re-analyze factors | `existing UC extension` | UC-42 | Only after confirmed factor/chart/evidence change |
| Confirm final ratio | `existing UC extension` | UC-14 | Human authority remains required |

## No new UC required

The current UCs already express the distinct actor goals. A new UC for “edit evidence” or “edit factor” would duplicate UC-37/UC-38 and split one maintenance goal unnecessarily. AI Chat is an alternate entry point into those goals.

## Required updates

1. Rewrite UC-23 into text-only and action-intent branches.
2. Add action-intent confirmation, draft, cancellation, stale-state and permission behavior to UC-23.
3. Add AI Chat alternate flows to UC-07, UC-09, UC-14, UC-37, UC-38 and UC-42.
4. Add Business Rules for intent classification, no persistence before confirmation, automatic-analysis boundaries and stale-state recovery.
5. Add a Flow branch for `Nhận yêu cầu → Phân loại → Trả lời hoặc tạo bản nháp → Xác nhận/Hủy → Lưu hoặc bỏ`.
6. Keep text-only requests outside mutation paths.

## Traceability gaps

- No stable existing Flow node is dedicated to AI Chat action classification and confirmation. Add nodes only in the current AI Chat flow area after checking the active flow source.
- IA has `Trao đổi với AI Chat` and entity action rows, so no IA row is needed for text-only answers. Confirmed action links should reuse those rows.
- Existing BR-170/171 cover generic chat mutation boundaries. New rules should be atomic and avoid duplicating those statements.

## Open decisions preserved

- Authority and wording for final ratio confirmation remain governed by UC-14/BR-119–124.
- Existing unresolved report/notification UCs remain unchanged.

## Implementation result — 2026-12-04

The follow-up design decision is recorded separately in `docs/ai-chat-action-use-cases-draft.md`: Chat mutations are split by business object into draft UCs `UC-50`–`UC-55`. These are documentation-only IDs pending approval; no runtime artifact has been changed for them.

- `UC-23` now separates text-only answers from confirmed action intents, with draft, confirm/cancel, stale-version, permission and retry handling.
- `UC-07`, `UC-09`, `UC-14`, `UC-37`, `UC-38`, `UC-42` retain their business goals and expose AI Chat as an alternate entry point.
- `BR-227`–`BR-231` are present in the canonical catalog. The Flow action nodes reference the relevant rules, including the automatic-analysis boundary.
- `flow-ai-chat-actions` is present in `flow-source.json`; the runtime migration adds it to an existing IndexedDB workspace without overwriting user-edited flows.
- Business Rule and Use Case runtime migrations merge missing seed content into server state instead of replacing existing records. IA migration attaches `UC-23`, `SCR-CASE-DETAIL`, and `flow-ai-chat-actions` to the persisted AI Chat row.

## Verification

- JavaScript syntax checks passed for modified screen files.
- `flow-source.json` parses as JSON; AI Chat flow has 8 nodes and 9 edges with no dangling references.
- Canonical Business Rule seed contains 206 rules and all `BR-227`–`BR-231` IDs.
- Local API is online. Existing server state contains 201 rules; additive migration will add only the five new AI Chat rules.
- Browser smoke test on the repository server (`127.0.0.1:8771`) confirmed the updated UC-23, IA link and 206-rule catalog. The standalone Playwright test package is unavailable.
- The older local server on `127.0.0.1:8770` serves `Documents/AMS/business-hub-mockup`, a different checkout; it cannot verify this repository change.
