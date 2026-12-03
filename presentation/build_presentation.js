// COSC 573 presentation — all charts regenerated from bundled CSV inputs.
// Rebuild: node build_presentation.js (requires pptxgenjs)
const pptxgen=require('pptxgenjs');
const fs=require('fs'); const path=require('path');
const pptx=new pptxgen();pptx.layout='LAYOUT_WIDE';pptx.author='Sola Famakin; Ngulefeh Fuanyi; Nimi Kenanagha';pptx.subject='COSC 573 Naive Bayes Spam Filtering';pptx.title='Implementation and Experimental Evaluation of a Naive Bayes Spam Filtering System Using Python';pptx.lang='en-US';
pptx.theme={headFontFace:'Aptos Display',bodyFontFace:'Aptos',lang:'en-US'};
const C={navy:'13243C',navy2:'1C3453',blue:'2B6CB0',blueLight:'E7F1FC',amber:'B7791F',amberLight:'FFF5E2',green:'2F855A',greenLight:'E7F5EF',purple:'6B46C1',purpleLight:'F1ECFB',ink:'223249',muted:'657487',line:'DEE5EF',bg:'F7F9FC',white:'FFFFFF',red:'B74452'};
const W=13.333,H=7.5;
const S=pptx.ShapeType;
function sh(sl,type,x,y,w,h,fill,line='none',radius=0.16){sl.addShape(type,{x,y,w,h,rectRadius:radius,line:line==='none'?{color:fill,transparency:100}:{color:line,width:1},fill:{color:fill},radius});}
function tx(sl,text,x,y,w,h,opt={}){sl.addText(text,{x,y,w,h,fontFace:'Aptos',fontSize:opt.fs||17,color:opt.color||C.ink,bold:!!opt.bold,breakLine:false,margin:0,align:opt.align||'left',valign:opt.valign||'mid',fit:'shrink',...opt});}
function line(sl,x1,y1,x2,y2,color=C.line,width=1){sl.addShape(S.line,{x:x1,y:y1,w:x2-x1,h:y2-y1,line:{color,width}})}
function base(title,kicker='COSC 573 · ARTIFICIAL INTELLIGENCE'){
 let sl=pptx.addSlide();sl.background={color:C.bg};sh(sl,S.rect,0,0,W,.14,C.blue);tx(sl,kicker.toUpperCase(),.65,.36,10,.26,{fs:10.5,bold:true,color:C.blue,charSpacing:1.4});tx(sl,title,.65,.75,12, .65,{fs:28.5,bold:true,color:C.navy});line(sl,.65,1.53,12.67,1.53);tx(sl,'FAMAKIN  ·  FUANYI  ·  KENANAGHA',.65,7.13,8,.18,{fs:9,color:C.muted,bold:true});tx(sl,String(pptx._slides.length).padStart(2,'0'),12.03,7.10,.58,.23,{fs:10,color:C.muted,align:'right'});return sl;
}
function card(sl,x,y,w,h,title,body,accent=C.blue){sh(sl,S.roundRect,x,y,w,h,C.white,C.line);sh(sl,S.rect,x,y,.065,h,accent);tx(sl,title,x+.2,y+.18,w-.37,.35,{fs:17,bold:true,color:C.navy});tx(sl,body,x+.2,y+.63,w-.38,h-.80,{fs:15.2,color:C.ink,breakLine:false,valign:'top'});}
function pill(sl,text,x,y,w,fill,color){sh(sl,S.roundRect,x,y,w,.34,fill);tx(sl,text,x+.09,y+.02,w-.18,.29,{fs:10.5,bold:true,color,align:'center'});}
function note(sl,t){if(sl.addNotes)sl.addNotes(t)}
function readCSV(file){let t=fs.readFileSync(path.join(__dirname,file),'utf8').trim().split(/\r?\n/);let hdr=t.shift().split(',');return t.map(x=>{let z=x.split(',');return Object.fromEntries(hdr.map((h,i)=>[h,z[i]]))})}
const words=readCSV('figure_word_posteriors.csv');const repeats=readCSV('figure_repeat.csv');
// 1 title
{
let sl=pptx.addSlide();sl.background={color:C.navy};sh(sl,S.rect,0,0,.17,H,C.amber);sh(sl,S.roundRect,9.93,1.55,2.77,3.72,C.navy2);tx(sl,'EMAIL WORDS',10.03,2.08,2.55,.4,{fs:18,color:'BDD7F3',bold:true,align:'center'});tx(sl,'↓',10.96,2.67,.58,.4,{fs:24,color:C.amber,align:'center'});tx(sl,'NAIVE BAYES',10.01,3.12,2.53,.4,{fs:18,color:C.white,bold:true,align:'center'});tx(sl,'SPAM  /  HAM',10.01,4.26,2.52,.4,{fs:18,color:'B5E3CF',bold:true,align:'center'});tx(sl,'COSC 573  /  ARTIFICIAL INTELLIGENCE',.82,.8,9,.32,{fs:13,color:'AFCBE9',bold:true,charSpacing:1.2});tx(sl,'Naive Bayes\nSpam Filtering',.82,1.47,9.05,2.1,{fs:44,color:C.white,bold:true,breakLine:false});tx(sl,'Implementation and Experimental Evaluation\nUsing Python',.84,3.82,8.85,.92,{fs:22,color:'C6DAEB'});line(sl,.82,5.24,8.35,5.24,'53708C',1.4);tx(sl,'Sola Famakin   ·   Ngulefeh Fuanyi   ·   Nimi Kenanagha',.84,5.56,10.9,.52,{fs:18,color:C.white,bold:true});tx(sl,'Department of Computer Science  |  Bowie State University  |  Fall 2026',.84,6.25,11.8,.38,{fs:13,color:'B8CBE1'});note(sl,'Introduce all three team members. The project implements the educational SpamHam Naive Bayes assignment and reports the original two labeled checks plus eleven controlled diagnostics.');
}
// 2
{
let sl=base('Problem, motivation, and research questions');card(sl,.7,1.88,5.75,3.75,'Why probabilistic spam filtering?','Email messages contain multiple uncertain word signals. Naive Bayes combines these signals into a transparent spam-vs-ham decision.\n\nThe objective is a faithful, reproducible implementation—not a production spam filter.',C.blue);card(sl,6.67,1.88,5.92,3.75,'Research questions','RQ1  Does the implementation pass supplied labeled tests?\n\nRQ2  How do mixed and repeated words change predictions?\n\nRQ3  How do normalization, floor choice, and unseen-word policies affect predictions?',C.amber);pill(sl,'Model transparency',.77,6.02,2.26,C.blueLight,C.blue);pill(sl,'Reproducibility',3.20,6.02,1.96,C.greenLight,C.green);pill(sl,'Honest evaluation',5.32,6.02,2.16,C.amberLight,C.amber);note(sl,'Highlight three research questions. Avoid claims about population-level accuracy: the project only has two labeled messages.');
}
// 3
{
let sl=base('Dataset: supplied word-count corpora');card(sl,.73,1.95,5.7,3.6,'SPAM COUNT FILE','6,245 listed unique words\n75,268 total word occurrences\n\nProvided labeled example:\nspamesim.txt  (140 tokens)',C.amber);card(sl,6.75,1.95,5.7,3.6,'HAM COUNT FILE','16,207 listed unique words\n290,673 total word occurrences\n\nProvided labeled example:\nhamesim.txt  (232 tokens)',C.green);sh(sl,S.roundRect,.74,5.89,11.72,.57,C.blueLight);tx(sl,'These are token occurrence counts, not counts of spam and ham messages.',1.04,5.99,11.2,.31,{fs:16,color:C.blue,bold:true,align:'center'});note(sl,'The dataset originates from instructor starter files. Word occurrences are not message class frequencies, so empirical class priors cannot be estimated from these totals.');
}
// 4 flow
{
let sl=base('Implemented inference pipeline');const blocks=[{x:.64,t:'COUNT FILES',b:'spamcount.txt\nhamcount.txt',c:C.blue},{x:3.29,t:'DICTIONARIES',b:'Token counts +\nclass totals',c:C.amber},{x:5.94,t:'MESSAGE',b:'Normalized\nknown tokens',c:C.green},{x:8.58,t:'LOG SCORES',b:'Likelihood floor\n+ summed logs',c:C.purple},{x:11.18,t:'POSTERIOR',b:'P(spam | m)\nthen decision',c:C.navy2}];for(const b of blocks){sh(sl,S.roundRect,b.x,2.48,1.53,1.72,C.white,b.c);tx(sl,b.t,b.x+.1,2.67,1.33,.32,{fs:12.1,bold:true,color:b.c,align:'center'});tx(sl,b.b,b.x+.09,3.09,1.35,.72,{fs:13.2,align:'center'});}for(let i=0;i<4;i++){let x=blocks[i].x+1.6;line(sl,x,3.3,blocks[i+1].x-.08,3.3,C.muted,1.8);sl.addShape(S.chevron,{x:blocks[i+1].x-.18,y:3.21,w:.16,h:.18,line:{transparency:100},fill:{color:C.muted}})}card(sl,1.1,5.09,11.1,1.14,'Key implementation fact','Counts are supplied. The Python program does not train on individual raw emails during inference.',C.blue);note(sl,'Explain dictionaries, normalization (lowercase and remove punctuation), skip unseen-both tokens, log scores and posterior. No raw-message retraining.');
}
// 5 math
{
let sl=base('Mathematical foundation: Naive Bayes');card(sl,.78,1.85,11.8,1.14,'Bayes posterior','P(S | m) = P(m | S) P(S) / [P(m | S) P(S) + P(m | H) P(H)]',C.blue);card(sl,.78,3.16,5.72,2.42,'Token likelihood and floor','P̂(w | C) = count_C(w) / N_C\n\nq_C(w) = max{ P̂(w | C), 10⁻⁵ }',C.amber);card(sl,6.67,3.16,5.9,2.42,'Stable log-domain inference','ℓ_C = ln P(C) + Σᵢ ln q_C(wᵢ)\n\nP(S | m) = 1 / [1 + exp(ℓ_H − ℓ_S)]',C.purple);tx(sl,'Assumptions: equal class priors P(S) = P(H) = 0.5; conditional token independence.',.93,6.03,11.6,.52,{fs:15,color:C.muted,align:'center'});note(sl,'Define C as spam or ham, m as a token sequence, N_C as class token total. The 1e-5 floor prevents log zero but is not normalized Laplace smoothing. Logs prevent multiplication underflow.');
}
// 6 worked
{
let sl=base('Worked example: the token “free”');card(sl,.75,1.95,5.57,3.52,'Observed training counts','Spam: 624 occurrences\nHam: 438 occurrences\n\nP(free | S) = 624 / 75,268 = 0.00829038\nP(free | H) = 438 / 290,673 = 0.00150685',C.blue);sh(sl,S.roundRect,6.56,1.95,5.94,3.52,C.navy);tx(sl,'POSTERIOR FOR ONE TOKEN',6.89,2.30,5.35,.36,{fs:15,bold:true,color:'C7DDF3',align:'center'});tx(sl,'84.62%',7.08,2.98,4.96,1.25,{fs:55,bold:true,color:C.white,align:'center'});tx(sl,'P(spam | “free”) = 0.846196',6.9,4.52,5.25,.39,{fs:17,color:'D9E8F6',align:'center'});tx(sl,'This is a model posterior for one constructed input—not the fraction of all real emails with “free” that are spam.',1.03,6.13,11.2,.55,{fs:14.6,color:C.muted,align:'center'});note(sl,'With equal priors, the 0.5 factors cancel. Divide 0.00829038 by 0.00829038+0.00150685 to get about 0.846196. Explain likelihood ratio and why it changes with repetition.');
}
// 7 implementation
{
let sl=base('Python implementation: the decision procedure');card(sl,.7,1.82,5.52,4.52,'Core code: SpamHam.evaluate_details(words)','1. Load and cache class totals\n\n2. Lowercase and strip punctuation\n\n3. Skip tokens unseen in both classes\n\n4. Apply 10⁻⁵ floor; sum log scores\n\n5. Return log-odds, coverage and posterior',C.blue);sh(sl,S.roundRect,6.46,1.83,6.08,4.52,C.navy);tx(sl,'NUMERICALLY STABLE RETURN',6.8,2.17,5.42,.45,{fs:14,bold:true,color:'C7DDF3'});tx(sl,'log_odds = log_spam - log_ham\n\nif log_odds >= 0:\n  p = 1 / (1 + exp(-log_odds))\nelse:\n  z = exp(log_odds)\n  p = z / (1 + z)',6.82,2.78,5.23,2.75,{fs:17.5,fontFace:'Courier New',color:C.white,breakLine:false});note(sl,'Walk through the actual function, including float-safe branching. Mention read file functions and entry points. Token normalization is implemented and class totals are cached. Unseen-both tokens contribute no evidence.');
}
// 8 experimental design
{
let sl=base('Experimental protocol: 13 cases, two distinct purposes');card(sl,.76,1.99,5.56,3.61,'TWO LABELED CASES','Instructor-provided spam message\nInstructor-provided ham message\n\nPurpose: compliance with supplied tests and expected class predictions.',C.green);card(sl,6.52,1.99,5.95,3.61,'ELEVEN CONTROLLED DIAGNOSTICS','Single-word evidence · mixed words\nWord repetition · empty input\nUnseen words · capitalized tokens\nPunctuation · long unseen repetition\n\nPurpose: probe model behavior—not accuracy.',C.amber);tx(sl,'The 13 core cases are recorded in classifications.csv; five extra limitation probes have a separate CSV.',.99,6.05,11.4,.4,{fs:16,bold:true,color:C.blue,align:'center'});note(sl,'Explicitly distinguish actual labels from synthetic probes. Diagnostic cases do not support precision/recall/F1 or estimates of general performance.');
}
// 9 labeled
{
let sl=base('Results: instructor-provided labeled examples');sh(sl,S.roundRect,.83,1.96,11.62,3.68,C.white,C.line);let cols=[.96,4.46,6.17,9.1];let widths=[3.35,1.57,2.77,2.15];const headers=['INPUT','TOKENS','P(SPAM | INPUT)','RESULT'];headers.forEach((h,i)=>tx(sl,h,cols[i],2.3,widths[i],.39,{fs:13,color:C.muted,bold:true}));line(sl,.97,2.86,12.14,2.86);const rows=[['spamesim.txt','140','1.0 (rounded)','SPAM · correct'],['hamesim.txt','232','3.64 × 10⁻⁴⁶','HAM · correct']];rows.forEach((r,j)=>{let yy=3.14+j*.96;r.forEach((a,i)=>tx(sl,a,cols[i],yy,widths[i],.42,{fs:i===2?18:18,bold:i===3,color:i===3?C.green:C.ink}));if(j===0)line(sl,.97,3.91,12.14,3.91)});pill(sl,'2 / 2 SUPPLIED TESTS PASSED',3.61,5.91,6.15,C.greenLight,C.green);tx(sl,'Coverage: spam 75/140 · ham 125/232    |    log-odds: +59.318 · −104.626',1.3,6.42,10.85,.32,{fs:14,color:C.blue,bold:true,align:'center'});note(sl,'Spam-favoring log-odds are +59.318 and -104.626, with recognized token counts 75/140 and 125/232. The 1.0 display is floating-point rounding; do not claim population-level accuracy from two labels.');
}
// 10 chart words
{
let sl=base('Diagnostic result: individual-word evidence');let x0=4.35,y0=2.1,maxW=7.18;for(let i=0;i<words.length;i++){const r=words[i],v=+r.spam_percent,yy=y0+i*.93,col=v>=50?C.blue:C.green;tx(sl,r.word,1.04,yy+.04,2.8,.42,{fs:19,bold:true});sh(sl,S.roundRect,x0,yy,maxW,.49,'E7ECF3');sh(sl,S.roundRect,x0,yy,maxW*v/100,.49,col);tx(sl,v.toFixed(2)+'%',11.54,yy-.01,1.02,.53,{fs:16,bold:true,color:col,align:'right'});}line(sl,4.35,6.2,11.53,6.2,C.line);tx(sl,'0%',4.35,6.25,.65,.26,{fs:10,color:C.muted});tx(sl,'100%',10.98,6.25,.65,.26,{fs:10,color:C.muted,align:'right'});tx(sl,'Single-word posterior predictions under the default 10⁻⁵-floor classifier.',.91,6.74,11.58,.33,{fs:13,color:C.muted,align:'center'});note(sl,'Money yields ~90.65%, free ~84.62%, linux ~40.62%, and listinfo ~15.96%. These are exact output-derived values. Describe differences via likelihood ratios.');
}
// 11 chart repetition
{
let sl=base('Diagnostic result: mixing and repeating evidence');const labels={'free':'“free”','free+linux':'“free linux”','free x5':'“free” × 5'};let x0=4.75,maxW=6.76;repeats.forEach((r,i)=>{let v=+r.spam_percent,y=2.07+i*1.23;tx(sl,labels[r.case_label]||r.case_label,.94,y,3.6,.47,{fs:20,bold:true});sh(sl,S.roundRect,x0,y,maxW,.65,'E7ECF3');sh(sl,S.roundRect,x0,y,maxW*v/100,.65,i===2?C.amber:C.blue);tx(sl,v.toFixed(2)+'%',11.72,y+.07,.83,.43,{fs:17,bold:true,color:i===2?C.amber:C.blue,align:'right'})});sh(sl,S.roundRect,.85,5.90,11.7,.98,C.white,C.line);sh(sl,S.rect,.85,5.90,.065,.98,C.amber);tx(sl,'Interpretation',1.05,6.01,10.98,.28,{fs:15.2,bold:true,color:C.navy});tx(sl,'A ham-associated word moderates spam evidence; repetition strengthens the spam signal.',1.05,6.36,10.98,.30,{fs:14.2,color:C.ink});note(sl,'From 84.62% for free, combined free+linux falls to 79.01%. Five repetitions of free yield 99.98%. This is a consequence of multinomial token repetition.');
}
// 12 limits
{
let sl=base('Model limitations: practical failure modes');card(sl,.71,1.86,5.82,2.08,'Negation and word order','not free → 84.62% spam, the same as free.\nnever free → about 88.7% spam.',C.red);card(sl,6.74,1.86,5.82,2.08,'Corpus-specific associations','subscribe quickly → about 42.7% spam (HAM).\nMailing-list vocabulary differs from modern marketing.',C.amber);card(sl,.71,4.18,5.82,2.04,'Obfuscation and unknown terms','fr3e money → about 90.6% spam.\nf r e e → 50% (all tokens skipped).',C.purple);card(sl,6.74,4.18,5.82,2.04,'Restricted evidence and features','Only two labeled emails; limited coverage.\nNo headers, URLs, HTML or feedback learning.',C.blue);note(sl,'Give actual diagnostic examples: not free and free match because not is absent; never has a learned spam association; subscribe quickly is ham in this particular corpus; fr3e evades the known vocabulary; no real-world quality guarantee.');
}
// smoothing sensitivity slide (new: data verified from supplied counts)
{
let sl=base('Why an unguarded Laplace change can fail');
card(sl,.72,1.85,5.75,3.83,'NAIVE ADD-ONE ON ALL INPUT TOKENS','Combined vocabulary: 18,659 distinct words\nSpam denominator: 93,927\nHam denominator: 309,332\n\n107 ham-example tokens absent in both\ndictionaries become ~3.29× likelier\nunder spam per token.',C.red);
card(sl,6.70,1.85,5.82,3.83,'HAM-EXAMPLE LOG-ODDS','Original ε = 10⁻⁵ floor:  −104.626\n\nAdd-one, score unseen-both:  +18.330\nWRONG: ham predicted as spam\n\nAdd-one, skip unseen-both:  −109.203\nCORRECT: ham remains ham',C.green);
tx(sl,'The reported model still uses the original floor; this is an OOV-policy sensitivity analysis.',.85,6.16,11.7,.48,{fs:16,bold:true,color:C.blue,align:'center'});
note(sl,'This comparison was verified with 18,659 distinct vocabulary words. Missing-both words induce a class-size denominator bias under naive add-one. The guard is to exclude words absent in both class dictionaries. Do not present add-one as an unconditional improvement.');
}
// 13 improvements / reproducibility
{
let sl=base('Reproducibility and proposed improvements');card(sl,.78,1.85,5.56,3.67,'REPRODUCIBLE DELIVERABLES','Python implementation + supplied tests\n13-case experiment runner\n5 separate limitation probes + saved CSVs\nRegenerable paper tables and figures\nGitHub repository and PDF/LaTeX sources',C.green);card(sl,6.58,1.85,5.92,3.67,'FUTURE VALIDATION WORK','Message-derived class priors\nIndependent labeled test corpus\nPrecision / recall / F1\nCalibration and real-world costs\nObfuscation robustness and feedback learning',C.blue);tx(sl,'github.com/Tamaranimi/COSC573-NaiveBayes-SpamFilter',1.4,6.07,10.6,.42,{fs:17,bold:true,color:C.blue,align:'center'});note(sl,'The package regenerates figures and tables from CSV, which verifies visualization reproduction, not independently rerunning all underlying experiments. Normalization and a guarded Laplace sensitivity comparison are now implemented; representative independent validation remains future work.');
}
// 14 verified live demonstration
{
let sl=base('Live demonstration: executable sequence');
sh(sl,S.roundRect,.72,1.79,11.9,4.38,C.navy);
tx(sl,'RUN FROM: cloned repository / SpamHam',1.07,2.04,10.9,.30,{fontFace:'Aptos',fs:15.3,bold:true,color:'BDD7F3'});
const commands=[
  'python src/main.py',
  'python src/live_demo.py',
  'python -m testrunner',
  'python -m unittest discover -s verification_tests -v'
];
commands.forEach((cmd,i)=>{
let y=2.51+i*.78;
sh(sl,S.roundRect,.99,y,.48,.39,C.blue);
tx(sl,String(i+1),1.07,y+.06,.32,.23,{fontFace:'Courier New',fs:13,color:C.white,bold:true,align:'center'});
tx(sl,cmd,1.59,y-.015,10.88,.49,{fontFace:'Courier New',fs:16.0,color:C.white,breakLine:false});
});
tx(sl,'At Email >:  free money   |   linux listinfo   |   blank Enter to exit',.83,6.37,11.73,.36,{fontFace:'Aptos',fs:14.0,color:C.blue,bold:true,align:'center'});
tx(sl,'Expected: 2 instructor tests OK  |  4 regression tests OK',1.05,6.78,11.21,.26,{fs:12.6,color:C.green,bold:true,align:'center'});
note(sl,'From the SpamHam project directory: run main.py; run live_demo.py; at Email > enter free money then linux listinfo, then press Enter on an empty line; once at PS> run the instructor testrunner, then run the four regression tests. Optional separate command: python run_experiments.py writes experiment CSVs; it is omitted from the timed sequence.');
}
// 15 conclusion
{
let sl=base('Conclusions and takeaways');sh(sl,S.roundRect,.83,1.91,11.67,1.07,C.navy);tx(sl,'Implemented and verified on the provided examples.',1.08,2.14,11.14,.59,{fs:23.4,color:C.white,bold:true,align:'center'});card(sl,.85,3.3,3.65,2.37,'What works','Numerically stable posterior scores; correct labels on two instructor examples.',C.green);card(sl,4.82,3.3,3.67,2.37,'What we learned','Token evidence compounds; matching normalization and OOV policies matter.',C.blue);card(sl,8.8,3.3,3.68,2.37,'What comes next','Independent labeled evaluation and robust smoothing policies.',C.amber);tx(sl,'Questions?',4.6,6.3,4.4,.58,{fs:25,bold:true,color:C.navy,align:'center'});note(sl,'Conclude without inflating performance. Reiterate two successful tests, eleven diagnostic cases, and the documented limitations. Invite questions on priors, independence, flooring, and sigmoid.');
}
// 16 references
{
let sl=base('References and source materials');const rows=[['Russell & Norvig (2022)','Artificial Intelligence: A Modern Approach, 4th ed., Global ed., Ch. 12 §§12.5–12.6'],['Raschka (2014)','Naive Bayes and Text Classification I — Introduction and Theory, arXiv:1410.5329'],['Sahami et al. (1998)','A Bayesian Approach to Filtering Junk E-Mail, AAAI Workshop'],['Apache SpamAssassin','spamassassin.apache.org — source-provenance context'],['Introduction to AI materials','SpamHam.zip educational assignment and provided test data']];let y=1.94;for(let i=0;i<rows.length;i++){sh(sl,S.roundRect,.89,y,11.55,.72,i%2?C.white:C.blueLight);tx(sl,rows[i][0],1.08,y+.10,3.2,.52,{fs:15,bold:true,color:C.navy});tx(sl,rows[i][1],4.22,y+.09,7.95,.52,{fs:13.8,color:C.ink});y+=.87}tx(sl,'Research paper and source: github.com/Tamaranimi/COSC573-NaiveBayes-SpamFilter/tree/main/paper',.91,6.77,11.58,.26,{fs:12,color:C.blue,align:'center'});note(sl,'These are the sources cited in the paper. Cite the full bibliography for additional details.');
}
pptx.writeFile({fileName:path.join(__dirname,'COSC573_NaiveBayes_Presentation.pptx')});
