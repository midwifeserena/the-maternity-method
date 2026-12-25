'use client';
import {useEffect,useRef,useState} from 'react';
import {CheckCircle2,XCircle,ArrowRight,RotateCcw} from 'lucide-react';
import {questions,quizResults} from './questions.mjs';
import styles from './quiz.module.css';

type Phase='intro'|'question'|'complete';
const letters=['A','B','C','D'];
export function PublicQuiz(){
 const [phase,setPhase]=useState<Phase>('intro'),[index,setIndex]=useState(0),[answers,setAnswers]=useState<Record<string,number>>({});
 const heading=useRef<HTMLHeadingElement>(null),first=useRef(true);
 const question=questions[index],selected=answers[question.id],answered=selected!==undefined,correct=answered&&selected===question.answer;
 const results=quizResults(answers);
 useEffect(()=>{
  if(first.current){first.current=false;return;}
  heading.current?.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'auto'});
 },[phase,index]);
 function select(option:number){
  if(phase!=='question')return;
  setAnswers(previous=>Object.prototype.hasOwnProperty.call(previous,question.id)?previous:{...previous,[question.id]:option});
 }
 function next(){
  if(!answered)return;
  if(index===questions.length-1)setPhase('complete');else setIndex(n=>n+1);
 }
 function restart(){
  setAnswers({});setIndex(0);setPhase('question');
 }
 return <main className={styles.page}>
  <div className={styles.shell}>
   <header className={styles.brand}>The Maternity Method</header>
   {phase==='intro'?<section className={styles.intro}>
    <h1 ref={heading} tabIndex={-1}>Free 10-question<br className={styles.desktopBreak}/> maternity quiz</h1>
    <p className={styles.lead}>NCLEX-style questions, one at a time. You'll see the answer and a simple reason after each one. There's no timer, so take a breath and go at your own pace.</p>
    <button className={styles.primary} onClick={()=>setPhase('question')}>Start the quiz</button>
    <p className={styles.disclaimer}>For exam study only. In clinical, follow your instructor and your facility's policies.</p>
   </section>:phase==='question'?<section className={styles.quiz}>
    <progress className={styles.progress} value={results.answered} max={questions.length} aria-label={results.answered+' of '+questions.length+' questions answered'}/>
    <div className={styles.meta}><span>Question {index+1} of {questions.length}</span><span>{question.topic}</span></div>
    <h1 ref={heading} tabIndex={-1} className={styles.question}>{question.question}</h1>
    <div className={styles.options} role="group" aria-label="Choose an answer">
     {question.options.map((option,i)=>{
      const isCorrect=answered&&i===question.answer,isIncorrect=answered&&i===selected&&i!==question.answer;
      return <button key={question.id+'-'+i} type="button" aria-pressed={selected===i} disabled={answered} className={[styles.option,isCorrect?styles.correct:'',isIncorrect?styles.incorrect:''].filter(Boolean).join(' ')} onClick={()=>select(i)}>
       <span className={styles.letter}>{letters[i]}.</span><span className={styles.answerText}>{option}</span>
       {isCorrect?<CheckCircle2 className={styles.answerIcon} aria-label="Correct answer" size={23}/>:isIncorrect?<XCircle className={styles.answerIcon} aria-label="Your incorrect answer" size={23}/>:null}
      </button>;
     })}
    </div>
    {answered&&<div className={styles.feedback} role="status" aria-live="polite">
     <div className={styles.feedbackHeading}>{correct?<CheckCircle2 size={22} aria-hidden="true"/>:<XCircle size={22} aria-hidden="true"/>}<h2>{correct?'That’s right!':'Not quite — here’s why.'}</h2></div>
     {!correct&&<p className={styles.correctLine}>Correct answer: {letters[question.answer]}. {question.options[question.answer]}</p>}
     <p>{question.rationale}</p>
     <a className={styles.reference} href={question.source.url} target="_blank" rel="noopener noreferrer">Reference: {question.source.name}</a>
    </div>}
    {answered&&<div className={styles.nextRow}><button className={styles.primary} onClick={next}>{index===questions.length-1?'See my results':'Next question'} <ArrowRight size={19} aria-hidden="true"/></button></div>}
   </section>:<section className={styles.complete}>
    <p className={styles.completeLabel}>Quiz complete</p>
    <h1 ref={heading} tabIndex={-1}>You did it!</h1>
    <div className={styles.score} aria-label={results.correct+' out of '+results.total+' correct'}><strong>{results.correct}<span>/{results.total}</span></strong><p>Correct answers · {Math.round(results.correct/results.total*100)}%</p></div>
    <p className={styles.lead}>{results.correct===results.total?'Excellent work. Keep practicing to build your clinical judgment.':'Every question is a chance to learn. Here’s how you did across the four maternity subjects.'}</p>
    <div className={styles.breakdown}>
     {Object.entries(results.sections).map(([name,group])=><div className={styles.resultRow} key={name}><span>{name}</span><progress value={group.correct} max={group.total} aria-label={name+' correct answers'}/><strong>{group.correct}/{group.total}</strong></div>)}
    </div>
    <div className={styles.resultActions}><a className={styles.primary} href="/launch">Explore The Maternity Method <ArrowRight size={19} aria-hidden="true"/></a><button className={styles.secondary} onClick={restart}><RotateCcw size={18} aria-hidden="true"/> Retake the quiz</button></div>
    <p className={styles.disclaimer}>This is a practice quiz, not a prediction of NCLEX performance or a clinical competency assessment.</p>
   </section>}
  </div>
 </main>
}
