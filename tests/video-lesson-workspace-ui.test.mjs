import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const workspace=readFileSync(new URL('../components/video-lesson-workspace.tsx',import.meta.url),'utf8');
test('video workspace exposes notes directly and no external lesson links or extra tabs',()=>{
 assert.match(workspace, /<section className="video-detail-panel" aria-label="My Notes">/);
 assert.match(workspace, /<textarea id="video-private-notes"/);
 assert.match(workspace, /Save notes/);
 assert.match(workspace, /Mark incomplete/);
 assert.doesNotMatch(workspace, /Open original video|video-detail-tabs|Lesson transcript|Explore course study sheets|Download the cheat sheet|target="_blank"/);
});
test('Mux iframe cannot open popups or navigate the top-level window',()=>{
 assert.match(workspace, /sandbox=\{source\.embed\.startsWith\('https:\/\/player\.mux\.com\/'\)\?'allow-scripts allow-same-origin':undefined\}/);
});
