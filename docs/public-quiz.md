# Standalone public maternity quiz

The public `/quiz` route is intentionally independent of the authenticated student platform and paid question bank. It is unlisted (no navigation links were added) and has noindex metadata. The link may be included in a Kit incentive email or any other email handled by the site owner. Anyone who obtains the link can access the practice quiz; it is not an authentication gate.

The quiz uses ten standalone single-answer practice questions in `app/quiz/questions.mjs`. The first matches the supplied screenshot; the remaining nine are newly written and include supporting references. The browser tracks selections in memory, shows a rationale after each answer, and summarizes results by category. There are no timers, submissions, student records, signup fields, new analytics tags or changes to Kit.

Review the clinical questions and linked references periodically. Scores are for educational practice only.

The only proxy change allows the exact public `/quiz` route to skip the unnecessary session refresh, like `/launch`. Protected course and admin routes are unchanged.
