# Rule-based assistant

The assistant is a collection of transparent keyword rules in `/api/assistant`, not a language model. It sorts neighborhood rows to answer score comparisons and aggregates complaints and facility rows from SQLite. Rules cover recurring categories (five or more reports in one area within seven days), unresolved counts, week-over-week category increases, low-dimension investigation candidates, facilities, and comparisons. Responses identify seeded records and scores as illustrative and admit when evidence is insufficient. Unrelated questions receive the requested scope notice.

Visitors can ask questions without an account; their chat stays in the current browser session. Signed-in users' conversations and messages are stored in SQLite and returned only to their owner. The profile section lists saved conversations, and the chat's New button starts a fresh private conversation.
