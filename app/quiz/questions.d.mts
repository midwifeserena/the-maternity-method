export type QuizQuestion={id:string;topic:string;category:string;question:string;options:string[];answer:number;rationale:string;source:{name:string;url:string}};
export const questions:QuizQuestion[];
export function quizResults(answers:Record<string,number>):{correct:number;answered:number;total:number;sections:Record<string,{correct:number;total:number}>};
