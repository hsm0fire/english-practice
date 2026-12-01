import { useMemo, useState } from 'react';
import {
  ArrowLeft, ArrowRight, BookOpen, Headphones, Languages, PenLine, CheckCircle2,
  Clock3, GraduationCap, Menu, Sparkles, Target, ChevronDown, RotateCcw
} from 'lucide-react';
import { grammarQuestions } from './data/grammar';
import ListeningAssessment from './ListeningAssessment';

type Lang = 'en' | 'ar';
type View = 'home' | 'test' | 'results' | 'listening';

const copy = {
  en: {
    navHome: 'Home', methodology: 'How it works', start: 'Start assessment', heroEyebrow: 'YOUR ENGLISH JOURNEY STARTS HERE',
    heroTitle: 'Discover your English level with confidence.',
    heroText: 'A thoughtful assessment of your English skills, designed around the CEFR framework. Find your strengths and what to work on next.',
    startNow: 'Start quick assessment', learnMore: 'Explore the skills', skillsTitle: 'Four skills. A clearer picture.',
    skillsSubtitle: 'English is more than grammar. Explore the four essential areas of language.',
    listening: 'Listening', listeningDesc: 'Understand conversations, announcements, and spoken English in context.',
    reading: 'Reading', readingDesc: 'Explore comprehension, meaning, vocabulary, and inference through texts.',
    writing: 'Writing', writingDesc: 'Express ideas clearly and develop your grammar, vocabulary, and organization.',
    grammar: 'Grammar', grammarDesc: 'Check your understanding of grammar structures from basic to advanced.',
    levels: 'CEFR levels', levelsText: 'From beginner to proficient, understand where you are and where to go.',
    aboutTitle: 'Assessment built around recognized learning standards',
    aboutText: 'Our learning-oriented questions are informed by the CEFR proficiency framework. This is an independent practice assessment, not an official certificate.',
    begin: 'Begin test', question: 'Question', of: 'of', choose: 'Choose the best answer', next: 'Next question',
    finish: 'See results', back: 'Back', yourResult: 'Your result', score: 'Score', correct: 'correct answers',
    tryAgain: 'Try again', home: 'Return home', feedback: 'Answer review', correctAnswer: 'Correct answer',
    explanation: 'Explanation', level: 'Estimated level', levelDesc: 'This is a preliminary estimate based on this short grammar quiz only.',
    quizTitle: 'Grammar quick check', quizSubtitle: 'A short sample to get you started. Choose the best answer for each question.',
    quizNotice: 'This quick check evaluates grammar only. It does not assess listening, reading, or writing.',
    minutes: 'About 5 minutes', questions: '12 questions', step: 'Your progress', select: 'Select an answer to continue',
    footer: 'Independent practice tool • CEFR-informed • Not an official certification',
    restart: 'Restart assessment', skillComing: 'Full skill assessment coming soon', listeningAvailable: 'Listening test available',
    scoreLabel: 'Grammar accuracy', strengths: 'What this score suggests', nextSteps: 'Suggested next steps',
    strengthHigh: 'You are applying many grammar patterns accurately. Try more challenging structures and longer sentences.',
    strengthMid: 'You have a foundation to build on. Review recurring grammar patterns and practice them in context.',
    strengthLow: 'Start with core sentence structures and everyday grammar, then gradually move to more complex forms.',
    nextHigh: 'Practice conditionals, reported speech, and complex sentence structures.',
    nextMid: 'Review verb tenses, articles, prepositions, and sentence structure.',
    nextLow: 'Focus on be, present simple, pronouns, articles, and basic word order.',
    homeLabel: 'Back to home', noAnswer: 'Please choose an answer first.'
  },
  ar: {
    navHome: 'الرئيسية', methodology: 'كيف يعمل الاختبار', start: 'ابدأ التقييم', heroEyebrow: 'رحلتك في تعلم الإنجليزية تبدأ هنا',
    heroTitle: 'اكتشف مستواك في الإنجليزية بثقة.',
    heroText: 'اختبار يقيّم مهاراتك باللغة الإنجليزية وفق إطار CEFR، ويحدد نقاط قوتك والجوانب التي تحتاج إلى تطوير.',
    startNow: 'ابدأ الاختبار السريع', learnMore: 'استكشف المهارات', skillsTitle: 'أربع مهارات. صورة أوضح لمستواك.',
    skillsSubtitle: 'اللغة الإنجليزية أكثر من قواعد. اكتشف المهارات الأساسية التي تكوّن مستواك.',
    listening: 'الاستماع', listeningDesc: 'فهم المحادثات والإعلانات واللغة المنطوقة ضمن سياقها.',
    reading: 'القراءة', readingDesc: 'قياس فهم النصوص والمعاني والمفردات والاستنتاج.',
    writing: 'الكتابة', writingDesc: 'التعبير عن الأفكار بوضوح وتطوير القواعد والمفردات وتنظيم النص.',
    grammar: 'القواعد', grammarDesc: 'اختبار فهم التراكيب والقواعد من المستوى الأساسي إلى المتقدم.',
    levels: 'مستويات CEFR', levelsText: 'من المبتدئ إلى المتمكن، تعرف على مستواك والخطوة التالية.',
    aboutTitle: 'تقييم مستند إلى معايير تعليمية معروفة',
    aboutText: 'تستند أسئلة التدريب إلى إطار CEFR. هذا اختبار تدريبي مستقل وليس شهادة رسمية.',
    begin: 'ابدأ الاختبار', question: 'السؤال', of: 'من', choose: 'اختر الإجابة الأنسب', next: 'السؤال التالي',
    finish: 'عرض النتيجة', back: 'السابق', yourResult: 'نتيجتك', score: 'الدرجة', correct: 'إجابات صحيحة',
    tryAgain: 'أعد الاختبار', home: 'العودة للرئيسية', feedback: 'مراجعة الإجابات', correctAnswer: 'الإجابة الصحيحة',
    explanation: 'التوضيح', level: 'المستوى التقريبي', levelDesc: 'هذه نتيجة أولية مبنية على اختبار القواعد القصير فقط.',
    quizTitle: 'اختبار سريع للقواعد', quizSubtitle: 'اختبار قصير كبداية. اختر الإجابة الصحيحة لكل سؤال.',
    quizNotice: 'هذا الاختبار يقيس القواعد فقط، ولا يقيّم الاستماع أو القراءة أو الكتابة.',
    minutes: 'حوالي 5 دقائق', questions: '12 سؤالاً', step: 'تقدمك', select: 'اختر إجابة للمتابعة',
    footer: 'أداة تدريب مستقلة • مسترشدة بـ CEFR • ليست شهادة رسمية',
    restart: 'إعادة الاختبار', skillComing: 'التقييم الكامل لهذه المهارة قيد التطوير', listeningAvailable: 'اختبار الاستماع متاح',
    scoreLabel: 'دقة القواعد', strengths: 'ماذا تعني هذه النتيجة؟', nextSteps: 'خطوات مقترحة للتطوير',
    strengthHigh: 'تستخدم كثيراً من القواعد بدقة جيدة. جرّب تراكيب أكثر تحدياً وجمل أطول.',
    strengthMid: 'لديك أساس يمكنك تطويره. راجع القواعد التي تتكرر وتدرّب على استخدامها ضمن سياق.',
    strengthLow: 'ابدأ بتراكيب الجمل الأساسية والقواعد اليومية، ثم انتقل تدريجياً إلى قواعد أكثر تعقيداً.',
    nextHigh: 'تدرّب على الشرطيات والكلام المنقول والتراكيب المعقدة.',
    nextMid: 'راجع الأزمنة وأدوات التعريف وحروف الجر وبناء الجملة.',
    nextLow: 'ركز على فعل be والمضارع البسيط والضمائر وأدوات التعريف وترتيب الكلمات.',
    homeLabel: 'العودة للرئيسية', noAnswer: 'يرجى اختيار إجابة أولاً.'
  }
} as const;

const skills = [
  { key: 'listening', icon: Headphones, color: 'violet' },
  { key: 'reading', icon: BookOpen, color: 'blue' },
  { key: 'writing', icon: PenLine, color: 'orange' },
  { key: 'grammar', icon: GraduationCap, color: 'green' }
] as const;

const levels = [
  { name: 'A1', en: 'Beginner', ar: 'مبتدئ' },
  { name: 'A2', en: 'Elementary', ar: 'أساسي' },
  { name: 'B1', en: 'Intermediate', ar: 'متوسط' },
  { name: 'B2', en: 'Upper intermediate', ar: 'فوق المتوسط' },
  { name: 'C1', en: 'Advanced', ar: 'متقدم' },
  { name: 'C2', en: 'Proficient', ar: 'متمكن' }
];

function levelForScore(score: number) {
  if (score >= 90) return 'C1';
  if (score >= 75) return 'B2';
  if (score >= 60) return 'B1';
  if (score >= 45) return 'A2';
  return 'A1';
}

function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [view, setView] = useState<View>('home');
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showReview, setShowReview] = useState(false);
  const t = copy[lang];
  const rtl = lang === 'ar';
  const questions = grammarQuestions;
  const current = questions[questionIndex];
  const score = useMemo(() => questions.filter(q => answers[q.id] === q.answerIndex).length, [questions, answers]);
  const percent = questions.length ? Math.round(score / questions.length * 100) : 0;
  const level = levelForScore(percent);

  const start = () => { setAnswers({}); setQuestionIndex(0); setShowReview(false); setView('test'); };
  const finish = () => setView('results');
  const skillLabel = (key: string) => t[key as keyof typeof t] as string;

  return (
    <div className={`app-shell ${rtl ? 'rtl' : 'ltr'}`} dir={rtl ? 'rtl' : 'ltr'}>
      <header className="site-header">
        <a className="brand" href="#" onClick={(e) => { e.preventDefault(); setView('home'); }}>
          <span className="brand-mark"><Languages size={22} /></span>
          <span>Lisan<span className="brand-dot">.</span><small>{rtl ? 'اختبر لغتك' : 'English assessment'}</small></span>
        </a>
        <nav className="desktop-nav">
          <button className="nav-link" onClick={() => setView('home')}>{t.navHome}</button>
          <a className="nav-link" href="#skills">{t.skillsTitle}</a>
          <a className="nav-link" href="#about">{t.methodology}</a>
        </nav>
        <div className="header-actions">
          <button className="language-button" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} aria-label="Switch language">
            <Languages size={17} /> {lang === 'en' ? 'العربية' : 'English'}
          </button>
          {view === 'home' && <button className="header-cta" onClick={start}>{t.start}<ArrowRight size={16} /></button>}
        </div>
      </header>

      {view === 'home' && <>
        <main>
          <section className="hero">
            <div className="hero-content">
              <div className="eyebrow"><Sparkles size={14} /> {t.heroEyebrow}</div>
              <h1>{t.heroTitle}</h1>
              <p className="hero-copy">{t.heroText}</p>
              <div className="hero-buttons">
                <button className="primary-button" onClick={start}>{t.startNow}<ArrowRight size={18} /></button>
                <a className="secondary-button" href="#skills">{t.learnMore}<ChevronDown size={16} /></a>
              </div>
              <div className="hero-meta"><span><Clock3 size={15} /> {t.minutes}</span><span><Target size={15} /> {t.questions}</span></div>
            </div>
            <div className="hero-visual" aria-label="English proficiency level illustration">
              <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
              <div className="level-card main-level"><span className="level-kicker">CEFR LEVEL</span><strong>B1</strong><span>{rtl ? 'متوسط' : 'Intermediate'}</span></div>
              <div className="floating-card float-top"><BookOpen size={17}/><span>{rtl ? 'فهم النصوص' : 'Reading skills'}</span></div>
              <div className="floating-card float-bottom"><Headphones size={17}/><span>{rtl ? 'فهم المحادثات' : 'Listening skills'}</span></div>
              <div className="hero-decoration decor-a">Aa</div><div className="hero-decoration decor-b">✦</div>
            </div>
          </section>

          <section className="skills-section" id="skills">
            <div className="section-heading"><span className="section-label">{rtl ? 'المهارات' : 'SKILLS'}</span><h2>{t.skillsTitle}</h2><p>{t.skillsSubtitle}</p></div>
            <div className="skill-grid">
              {skills.map(({ key, icon: Icon, color }) => <article className={`skill-card ${color}`} key={key}>
                <div className="skill-icon"><Icon size={22}/></div><h3>{skillLabel(key)}</h3><p>{skillLabel(key + 'Desc')}</p>
                <span className="skill-status">{key === 'grammar' ? (rtl ? 'اختبار متاح' : 'Quick test available') : key === 'listening' ? t.listeningAvailable : t.skillComing}</span>
                {(key === 'grammar' || key === 'listening') && <button className="skill-start" onClick={() => key === 'listening' ? setView('listening') : start()}>{t.begin}<ArrowRight size={15}/></button>}
              </article>)}
            </div>
          </section>

          <section className="levels-section">
            <div className="levels-copy"><span className="section-label">{rtl ? 'إطار التقييم' : 'ASSESSMENT FRAMEWORK'}</span><h2>{t.levels}</h2><p>{t.levelsText}</p></div>
            <div className="level-strip">{levels.map((item, i) => <div className={`level-item level-${i}`} key={item.name}><strong>{item.name}</strong><span>{rtl ? item.ar : item.en}</span></div>)}</div>
          </section>
          <section className="about-section" id="about"><div className="about-icon"><CheckCircle2 size={24}/></div><div><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><a href="https://www.coe.int/en/web/common-european-framework-reference-languages" target="_blank" rel="noreferrer">{rtl ? 'تعرف على إطار CEFR' : 'Explore the CEFR framework'} <ArrowRight size={15}/></a></div></section>
        </main>
        <footer className="site-footer"><span className="footer-brand">Lisan.</span><span>{t.footer}</span></footer>
      </>}

      {view === 'test' && current && <main className="test-page">
        <div className="test-top"><button className="back-button" onClick={() => setView('home')}><ArrowLeft size={17}/>{t.homeLabel}</button><span className="test-chip"><GraduationCap size={16}/>{t.quizTitle}</span></div>
        <div className="test-card">
          <div className="test-card-heading"><div><span className="section-label">{t.step}</span><h1>{t.quizTitle}</h1><p>{t.quizSubtitle}</p></div><div className="test-time"><Clock3 size={16}/>{t.minutes}</div></div>
          <div className="progress-track"><div className="progress-fill" style={{width: `${((questionIndex+1)/questions.length)*100}%`}}/></div>
          <div className="question-count">{t.question} {questionIndex+1} {t.of} {questions.length}</div>
          <h2 className="question-prompt">{lang === 'ar' ? current.promptAr : current.prompt}</h2>
          <p className="question-hint">{t.choose}</p>
          <div className="answer-options">{(lang === 'ar' ? current.optionsAr : current.options).map((option, index) => <button key={index} className={`answer-option ${answers[current.id] === index ? 'selected' : ''}`} onClick={() => setAnswers(prev => ({...prev, [current.id]: index}))}><span className="option-letter">{String.fromCharCode(65+index)}</span><span>{option}</span>{answers[current.id] === index && <CheckCircle2 size={18}/>}</button>)}</div>
          <div className="test-footer"><button className="secondary-button" onClick={() => setQuestionIndex(i => Math.max(0,i-1))} disabled={questionIndex===0}><ArrowLeft size={16}/>{t.back}</button><button className="primary-button" disabled={answers[current.id] === undefined} onClick={() => questionIndex === questions.length-1 ? finish() : setQuestionIndex(i => i+1)}>{questionIndex === questions.length-1 ? t.finish : t.next}<ArrowRight size={17}/></button></div>
        </div>
        <p className="test-disclaimer">{t.quizNotice}</p>
      </main>}

      {view === 'listening' && <ListeningAssessment lang={lang} onHome={() => setView('home')} />}

      {view === 'results' && <main className="results-page">
        <div className="results-header"><div className="result-success"><CheckCircle2 size={22}/></div><span className="section-label">{t.yourResult}</span><h1>{t.score}</h1><p>{t.levelDesc}</p></div>
        <div className="result-summary"><div className="result-score"><span>{t.scoreLabel}</span><strong>{percent}%</strong><small>{score} / {questions.length} {t.correct}</small></div><div className="result-level"><span>{t.level}</span><strong>{level}</strong><small>{levels.find(l => l.name === level)?.[lang === 'ar' ? 'ar' : 'en']}</small></div></div>
        <div className="result-insight"><h2>{t.strengths}</h2><p>{percent >= 75 ? t.strengthHigh : percent >= 45 ? t.strengthMid : t.strengthLow}</p><h2>{t.nextSteps}</h2><p>{percent >= 75 ? t.nextHigh : percent >= 45 ? t.nextMid : t.nextLow}</p></div>
        <button className="review-toggle" onClick={() => setShowReview(v => !v)}>{t.feedback}<ChevronDown size={17}/></button>
        {showReview && <div className="review-list">{questions.map((q, i) => <article className="review-item" key={q.id}><div className="review-question"><span className={answers[q.id] === q.answerIndex ? 'review-correct' : 'review-wrong'}>{answers[q.id] === q.answerIndex ? '✓' : '×'}</span><strong>{i+1}. {lang === 'ar' ? q.promptAr : q.prompt}</strong></div><p>{t.correctAnswer}: <b>{(lang === 'ar' ? q.optionsAr : q.options)[q.answerIndex]}</b></p><p className="review-explanation">{t.explanation}: {lang === 'ar' ? q.explanationAr : q.explanation}</p></article>)}</div>}
        <div className="results-actions"><button className="primary-button" onClick={start}><RotateCcw size={17}/>{t.tryAgain}</button><button className="secondary-button" onClick={() => setView('home')}>{t.home}</button></div>
        <p className="test-disclaimer">{t.quizNotice}</p>
      </main>}
    </div>
  );
}

export default App;
