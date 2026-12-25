# Video-only lesson workspace

`/video-lessons` now opens the published course library in a full-window branded workspace, replacing the generic card list on that route. Its burgundy playlist, cream background, serif headings and rose controls follow the supplied Maternity Method reference. It contains no checkpoint quizzes, quiz filters, AI chat, generated transcripts or fabricated video controls.

The sidebar has title/duration, search, subject filtering, the active lesson, real completion checkmarks and course completion count. Desktop collapse and a mobile drawer keep the player usable at narrow widths. The workspace has a visible exit/back control and keyboard Escape support. Below the player is the private notes editor, displayed directly without Overview, Transcript or study-sheet links. The study-sheet library remains available in Study Studio. Previous/Next browse lessons; Complete & Continue marks a lesson complete and advances. Completion can be undone. Merely watching or skipping a lesson does not imply completion. Video completion is independent of all exam scores, usage and readiness calculations.

Existing YouTube and Vimeo URL forms, including unlisted Vimeo hashes, keep their embedded players. HTTPS direct video files use native video controls. Playback speed, captions and fullscreen are supplied by those players, when supported by the host. The UI does not display unsupported custom controls. Mux public playback uses an embedded player with a sandbox restricting pop-ups and top-level navigation. The workspace does not offer external video links; unsupported or invalid URLs show an unavailable message. Public Mux playback IDs are not protected access tokens; use signed playback for access control.

Direct video files save playback position about every 15 playback seconds and on pause/end, and restore the saved position when reopened. The last recently saved unfinished lesson opens by default. The direct host must support normal browser playback/byte ranges and the codec must work on the target device. YouTube/Vimeo embeds do not report position to this implementation; they retain their native controls. No iframe watch percentage or resume position is invented.

## Supabase setup

The production database now has the private lesson-progress setup from `supabase/migrations/202611150001_video_lesson_workspace.sql`. Review and test it in staging before applying it to another environment. It adds four optional metadata columns to `lessons` and a separate `lesson_progress` table. Existing lessons, URLs, published state, exam tables and scores are not overwritten. It is rerunnable. No new storage bucket, service key or dependency is required. The migration adds fields without deleting existing content or changing lesson publication.

`lesson_progress` has one private row per authenticated user/lesson: notes, manual completion, actual direct-file position/duration, revision and update time. RLS includes a restrictive owner guard. Direct browser writes are denied; an authenticated RPC derives the owner from auth.uid(), checks publication, bounds fields and rejects stale revisions. A per-owner/lesson transaction lock serializes concurrent saves. The API ignores client-supplied owner/score fields. Auth changes remount private UI state. Reads are no-store. Notes are limited to 20,000 characters.

The layout and published videos work before this SQL is installed; notes/completion controls remain unavailable with a clear message. For a new environment, apply the migration in the Supabase SQL Editor and verify `video_workspace_ready = true`, the owner-only read policies and the RPC grants.

## Managing lessons without source edits

Continue using Supabase Table Editor > lessons. Existing title, category, description, video_url and published fields remain the source of the library. Optional new fields:

- `sort_order`: a lesson's sequence (1, 2, 3…). Unspecified lessons retain their existing newest-first relative order.
- `duration_seconds`: verified length in seconds; leave blank if unknown. Native file duration can also appear after saving playback progress.
- `transcript`: instructor-provided transcript text. This metadata is retained for compatibility but not displayed by the video workspace.
- `study_guide_slug`: legacy bundled study sheet metadata; for example `12-placental-bleeding` for placental abruption. Valid slugs are in lib/study-guide-catalog.mjs. Exact guide titles and a few unambiguous aliases also match automatically. Otherwise the resource links to the course-sheet library.

Do not add placeholder lessons or clinical claims to fill the playlist. Only published records appear. There is no new video-administration screen in this change.

## Notes and failure handling

Notes are explicitly saved with Save notes; leaving/switching with edited notes first attempts a save and stays on the lesson on failure. Direct-video checkpoints also save the current note draft. Reload progress is disabled while notes are unsaved. Copy notes before a browser reload if a conflict occurs. Browser unload warnings help with unsaved notes, but forced closure/offline operation cannot guarantee the final edit is synced. No offline or local-storage copy of private lesson notes is created.

## Validation

Unit tests cover embed URL safety, Vimeo hashes, direct files, explicit/unambiguous PDF linking and bounded progress. API tests cover authentication, owner-scoped reads, publication checks, whitelisted writes and revision conflicts. Disposable PostgreSQL checks cover migration reruns, own-row access despite a broad policy, independent accounts, stale revisions, unpublished lessons, and anonymous/direct-write rejection. No exam tables are needed by these tests.

Earlier Chromium tests use actual UI, stubbed provider frames/private APIs and a real byte-range-served MP4. They exercise notes/save failures/reload/account switching, completion and undo, filters, legacy PDF links and transcript UI, direct-video resume, desktop collapse, mobile drawer and 320/390/768/1450 widths, empty libraries and missing setup. Actual YouTube/Vimeo playback and production credentials are not tested. A source-level regression test now checks that notes appear directly, the external link and auxiliary lesson tabs are removed, and Mux iframes disallow pop-ups and top-level navigation. Screenshots use a clearly marked player placeholder, not fabricated course video content. TypeScript, scoped ESLint, the repository Node suite and a production build are checked.
