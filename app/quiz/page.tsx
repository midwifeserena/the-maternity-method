import type {Metadata} from 'next';
import {PublicQuiz} from './quiz-client';
export const metadata:Metadata={
 title:'Free 10-question maternity quiz | The Maternity Method',
 description:'Practice 10 NCLEX-style maternity and newborn nursing questions, one at a time, with immediate rationales.',
 robots:{index:false,follow:false},
};
export default function QuizPage(){return <PublicQuiz/>;}
