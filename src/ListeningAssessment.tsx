import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Headphones, RotateCcw, Volume2, PauseCircle } from 'lucide-react';
import { listeningQuestions } from './data/listening';

type Lang = 'en' | 'ar';
type Props = { lang: Lang; onHome: () => void };

const levelFromPercent = (p: number) => p >= 90 ? 'C1' : p >= 75 ? 'B2' : p >= 60 ? 'B1' : p >= 40 ? 'A2' : 'A1';

export default function ListeningAssessment({ lang, onHome }: Props) {
  const rtl = lang === 'ar';
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [plays, setPlays] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [voiceReady, setVoiceReady] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const current = listeningQuestions[index];
  const score = useMemo(() => listeningQuestions.filter(q => answers[q.id] === q.answerIndex).length, [answers]);
  const percent = Math.round(score / listeningQuestions.length * 100);
  const maxPlays = 2;
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    if (!supported) return;
    const check = () => setVoiceReady(window.speechSynthesis.getVoices().length > 0);
    check();
    window.speechSynthesis.addEventListener('voiceschanged', check);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', check);
  }, [supported]);

  useEffect(() => () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  }, []);

  const playAudio = () => {
    if (!supported || playing || (plays[current.id] ?? 0) >= maxPlays) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(current.audioText);
    utterance.lang = 'en-US';
    utter.rate = current.level === 'A1' ? 0.78 : current.level === 'A2' ? 0.88 : current.level === 'B1' ? 0.98 : current.level === 'B2' ? 1.04 : 1.08;
    utterance.pitch = 1;
    const voices = window.speechSynthesis.getVoices();
    const englishVoices = voices.filter(v => /^en(-|_)/i.test(v.lang));
    const preferred = englishVoices.find(v => /google.*(us|uk).*english|english.*(us|uk)|samantha|daniel|aria/i.test(v.name)) || englishVoices[0];
    if (preferred) utterance.voice = preferred;
    utterance.onstart = () => setPlaying(true);
    utterance.onend = () => setPlaying(false);
    utter.onerror = () => setPlaying(false);
    utteranceRef.current = utterance;
    setPlays(prev => ({ ...prev, [current.id]: (prev[current.id] ?? 0) + 1 }));
    window.speechSynthesis.speak(utterance);
  };
  const stopAudio = () => { if (supported) window.speechSynthesis.cancel(); setPlaying(false); };

  const startOver = () => { stopAudio(); setIndex(0); setAnswers({}); setPlays({}); setFinished(false); };
  const next = () => { stopAudio(); if (index === listeningQuestions.length - 1) setFinished(true); else setIndex(i => i + 1); };
  const correctText = (q: typeof current) => (lang === 'ar' ? q.optionsAr : q.options)[q.answerIndex];

  return <main className="listening-page" dir={rtl ? 'rtl' : 'ltr'}>
    <div className="listen-top"><button className="back-button" onClick={() => { stopAudio(); onHome(); }}><ArrowLeft size={17}/>{rtl ? 'العودة للرئيسية' : 'Back to home'}</button><span className="listen-chip"><Headphones size={16}/>{rtl ? 'اختبار الاستماع' : 'Listening assessment'}</span></div>
    {!finished ? <section className="listen-card">
      <div className="listen-heading"><div><span className="section-label">{rtl ? 'تقدمك' : 'YOUR PROGRESS'}</span><h1>{rtl ? 'اختبار الاستماع' : 'Listening assessment'}</h1><p>{rtl ? 'استمع إلى المقطع ثم اختر الإجابة الصحيحة.' : 'Listen to the audio, then choose the best answer.'}</p></div><span className="listen-level">{current.level}</span></div>
      <div className="listen-progress"><span style={{ width: ((index+1)/listeningQuestions.length*100)+'%' }}/></div>
      <div className="listen-count">{rtl ? 'السؤال' : 'Question'} {index+1} / {listeningQuestions.length}</div>
      <div className="audio-box"><div className="audio-icon"><Headphones size={25}/></div><div className="audio-copy"><strong>{rtl ? 'المقطع الصوتي' : 'Audio passage'}</strong><small>{rtl ? 'يمكنك الاستماع مرتين فقط' : 'You can listen up to two times'}</small></div><div className="audio-actions">{playing ? <button className="audio-play" onClick={stopAudio}><PauseCircle size={21}/>{rtl ? 'إيقاف' : 'Stop'}</button> : <button className="audio-play" onClick={playAudio} disabled={!supported || (plays[current.id] ?? 0) >= maxPlays}><Volume2 size={21}/>{rtl ? 'استمع' : 'Listen'}</button>}<span className="play-count">{maxPlays-(plays[current.id]??0)} {rtl ? 'مرات متبقية' : 'plays left'}</span></div></div>
      {!supported && <p className="listen-warning">{rtl ? 'متصفحك لا يدعم الصوت التلقائي. جرّب متصفحاً آخر.' : 'Your browser does not support speech playback. Try another browser.'}</p>}
      <h2 className="listen-prompt">{rtl ? current.promptAr : current.prompt}</h2><p className="listen-hint">{rtl ? 'اختر الإجابة الأنسب' : 'Choose the best answer'}</p>
      <div className="listen-options">{(rtl ? current.optionsAr : current.options).map((option,i)=><button key={i} className={'listen-option '+(answers[current.id]===i?'selected':'')} onClick={()=>setAnswers(prev=>({...prev,[current.id]:i}))}><span className="listen-letter">{String.fromCharCode(65+i)}</span><span>{option}</span>{answers[current.id]===i&&<CheckCircle2 size={18}/>}</button>)}</div>
      <div className="listen-footer"><button className="secondary-button" disabled={index===0} onClick={()=>{stopAudio();setIndex(i=>Math.max(0,i-1));}}><ArrowLeft size={16}/>{rtl?'السابق':'Previous'}</button><button className="primary-button" disabled={answers[current.id]===undefined} onClick={next}>{index===listeningQuestions.length-1?(rtl?'إنهاء الاختبار':'Finish test'):(rtl?'السؤال التالي':'Next question')}<ArrowRight size={17}/></button></div>
      <p className="listen-disclaimer">{rtl?'الأسئلة تدريبية مستقلة ومسترشدة بمعايير CEFR. الأصوات تعتمد على المتصفح وقد تختلف بين الأجهزة.':'Independent practice questions informed by CEFR. Speech voices are browser-provided and may vary by device.'}</p>
    </section> : <section className="listen-results">
      <div className="listen-result-icon"><CheckCircle2 size={24}/></div><span className="section-label">{rtl?'نتيجتك':'YOUR RESULT'}</span><h1>{rtl?'نتيجة الاستماع':'Listening result'}</h1><p>{rtl?'النتيجة تقديرية وتعتمد على هذا الاختبار القصير.':'This estimate is based on this short listening quiz only.'}</p>
      <div className="listen-score-row"><div><span>{rtl?'الدرجة':'Score'}</span><strong>{percent}%</strong><small>{score} / {listeningQuestions.length} {rtl?'إجابات صحيحة':'correct'}</small></div><div><span>{rtl?'المستوى التقريبي':'Estimated level'}</span><strong>{levelFromPercent(percent)}</strong><small>{rtl?'مسترشد بـ CEFR':'CEFR-informed'}</small></div></div>
      <div className="listen-review"><h2>{rtl?'مراجعة الإجابات':'Answer review'}</h2>{listeningQuestions.map((q,i)=><article className="listen-review-item" key={q.id}><strong>{i+1}. {rtl?q.promptAr:q.prompt}</strong><p className={answers[q.id]===q.answerIndex?'review-correct':'review-wrong'}>{answers[q.id]===q.answerIndex?(rtl?'إجابة صحيحة':'Correct'):(rtl?'إجابة خاطئة':'Incorrect')}</p><p>{rtl?'الإجابة الصحيحة: ':'Correct answer: '}{correctText(q)}</p><p>{rtl?q.explanationAr:q.explanation}</p></article>)}</div>
      <div className="results-actions"><button className="primary-button" onClick={startOver}><RotateCcw size={17}/>{rtl?'إعادة الاختبار':'Try again'}</button><button className="secondary-button" onClick={onHome}>{rtl?'العودة للرئيسية':'Back home'}</button></div>
      <p className="listen-disclaimer">{rtl?'هذا اختبار تدريبي وليس شهادة رسمية.':'Practice only, not an official certificate.'}</p>
    </section>}
  </main>;
}
