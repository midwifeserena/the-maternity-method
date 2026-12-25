import test from 'node:test';
import assert from 'node:assert/strict';
import {questions,quizResults} from '../app/quiz/questions.mjs';

test('the standalone quiz contains ten distinct, referenced questions covering all four maternity categories',()=>{
 assert.equal(questions.length,10);
 assert.equal(new Set(questions.map(q=>q.id)).size,10);
 assert.deepEqual(new Set(questions.map(q=>q.category)),new Set(['Antepartum','Intrapartum','Postpartum','Newborn']));
 for(const q of questions){
  assert.equal(q.options.length,4);
  assert.equal(new Set(q.options).size,4);
  assert(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<4);
  assert(q.rationale.length>30);
  assert.equal(new URL(q.source.url).protocol,'https:');
 }
});
test('quiz results count accurate answers, ignore invalid or extraneous entries, and group by subject',()=>{
 assert.equal(quizResults({}).correct,0);assert.equal(quizResults({}).answered,0);
 const all=Object.fromEntries(questions.map(q=>[q.id,q.answer]));
 const result=quizResults(all);
 assert.equal(result.total,10);assert.equal(result.correct,10);assert.equal(result.answered,10);
 assert.equal(Object.values(result.sections).reduce((n,s)=>n+s.correct,0),10);
 const first=questions[0];
 const missed=quizResults({...all,[first.id]:3,unrelated:0});
 assert.equal(missed.correct,9);assert.equal(missed.answered,10);
 const malformed=quizResults({[first.id]:99,unrelated:1});
 assert.equal(malformed.correct,0);assert.equal(malformed.answered,0);
});
