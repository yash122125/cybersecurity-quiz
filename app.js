
(function(){
  const e = React.createElement;
  const QUESTIONS = window.QUESTIONS || [];

  // Fisher-Yates shuffle
  function shuffleArray(arr){
    const a = arr.slice();
    for(let i=a.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [a[i],a[j]] = [a[j],a[i]];
    }
    return a;
  }

  function prepareQuestions(){
    // shuffle questions, and shuffle options inside each
    const qsh = shuffleArray(QUESTIONS).map(q=>{
      return {
        q: q.q,
        options: shuffleArray(q.options),
        answer: q.answer
      };
    });
    return qsh;
  }

  function App(){
    const [items] = React.useState(prepareQuestions());
    const [answers, setAnswers] = React.useState(Array(items.length).fill(null));
    // live score
    const score = answers.reduce((s,a,i)=> s + (a === items[i].answer ? 0.5 : 0), 0);
    const answeredCount = answers.filter(Boolean).length;

    function select(i,opt){
      const a = answers.slice();
      a[i] = opt;
      setAnswers(a);
    }

    return e('div',{className:'container'},
      e('div',{className:'header'},
        e('div',{},
          e('div',{className:'title'},'Cybersecurity Quiz'),
          e('div',{className:'subtitle'},'All questions on one page — pick an option to see immediate feedback. Questions and options are shuffled each load.')
        ),
        e('div',{className:'topbar'},
          e('div',{className:'badge'}, `${answeredCount} / ${items.length} answered`),
          e('div',{className:'badge'}, `Score: ${score} / ${(items.length*0.5).toFixed(1)}`)
        )
      ),
      e('div',{className:'grid'},
        items.map((q,idx)=>{
          const user = answers[idx];
          const correct = user === q.answer;
          return e('div',{key:idx, className:'questionCard'},
            e('div',{className:'qhead'},
              e('div',{className:'qtext'}, `${idx+1}. ${q.q}`),
              e('div',{className:'small'}, `${user ? (correct ? '✔ Correct' : '✖ Wrong') : 'Not answered'}`)
            ),
            e('div',{className:'options'},
              q.options.map(opt=>{
                const sel = user === opt;
                return e('label',{key:opt, className:`optionBtn ${sel ? 'selected' : ''}`},
                  e('input',{type:'radio', name:`q${idx}`, checked:sel, onChange:()=>select(idx,opt)}),
                  e('span',{}, opt)
                )
              })
            ),
            user ? (
              user === q.answer ?
                e('div',{className:'small correct', style:{marginTop:10}}, 'Correct ✓') :
                e('div',{className:'small wrong', style:{marginTop:10}}, ['Wrong ✖ — Correct answer: ', e('strong',{}, q.answer)])
            ) : null
          )
        })
      ),
      e('div',{className:'controls'},
        e('div',{},
          e('button',{className:'btn secondary', onClick:()=>{ window.location.reload(); }}, 'Shuffle & Restart'),
        ),
        e('div',{},
          e('button',{className:'btn', onClick:()=>{ window.scrollTo({top:0, behavior:'smooth'}); }}, 'Back to top')
        )
      ),
      e('footer',{}, 'Open this folder in VS Code and open index.html (or use Live Server). Built for your assignment.')
    );
  }

  ReactDOM.render(e(App), document.getElementById('root'));
})();
