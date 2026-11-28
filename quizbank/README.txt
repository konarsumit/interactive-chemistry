CHEMISTRY QUIZ BANK  (9 pages, one shared layout)

Files
  n5.html, higher.html, ah.html, gcse-aqa.html, gcse-ocr-a.html,
  alevel-aqa.html, alevel-ocr-a.html, alevel-ocr-b.html,
  alevel-wjec-wales.html                                  -> the 9 pages
  quiz.css, quiz.js                                       -> shared layout + logic (edit once, all pages change)
  banks/<id>.js                                           -> the questions for each page (edit these to expand)

Upload the whole folder (keep the "banks" sub-folder) to the website. Pages also work by double-clicking the .html file.

Add a question: open banks/<id>.js and add one more line inside "questions":[ ... ]
  {id:'bonding-07',topic:'bonding',q:'Question text?',options:['A','B','C','D'],answer:2,explanation:'Why it is right.'},
  - answer = position of the correct option, counting from 0 (0=A, 1=B, 2=C, 3=D). Options are shuffled for students.
  - topic must match a topic id in the "topics" list at the top of the same file.

Structure (matches each syllabus): every bank has  units:[{id,name}]  and  topics:[{id,name,unit}]
  - unitLabel / topicLabel say what the levels are called on the page (Area, Paper, Topic, Section, Module, Storyline, Unit).
  - Students see each unit as a heading with a "Whole unit (mixed)" button, then its topics underneath.
  - A topic with no questions yet is hidden from students; validate.js lists it as a "coverage gap".
Add a topic: add {id:'newid',name:'Name shown',unit:'<an existing unit id>'} to "topics", then add questions with topic:'newid'.
Add a unit: add {id:'newunit',name:'Name shown'} to "units", then give at least one topic  unit:'newunit'.

Check your edits:  node validate.js banks/<id>.js   (checks structure, 4 distinct options, topic ids, duplicates, and flags years / exam-source words)

Add a figure (diagram) to a question
  1. Put the picture in the "img" folder (SVG is best; PNG/JPG also work). Name it after the question id, e.g. img/n5-organic-13.svg.
  2. Add this after q:'...' in the question:  figure:{src:'img/n5-organic-13.svg',alt:'Describe what the picture shows, without giving away the answer.'}
     Optional caption:  figure:{src:'...',alt:'...',caption:'Figure 1'}
  3. node validate.js banks/<id>.js  checks the file exists and the alt text is present.
  All figures must be original (drawn for this site), never copied from past papers or textbooks.

WRITTEN QUESTIONS (self-marked long answers)
  A question with  type:'written'  shows a text box; the student then opens a marking guide, ticks the marks earned and sees a model answer.
  {id:'energy-w01', topic:'energy', type:'written', marks:3,
   q:'Question text. Use \n for new lines and (a), (b) parts with marks in brackets.',
   points:[{t:'Marking point 1 text',m:1},{t:'Marking point 2 text',m:1},{t:'Marking point 3 text',m:1}],   // m values must add up to marks
   model:'Full model answer / worked solution (REQUIRED for every written question).',
   explanation:'Optional tip shown under the model answer.'}
  - No options/answer fields. Marks 1-9. validate.js checks that the points add up to the marks and that a model answer exists.
  - The setup page shows a "Question type" switch (All / Multiple choice / Written) when a bank contains both kinds.
  - Results show marks (e.g. 14 / 18 marks) and, for written questions, the marking points missed plus the model answer.

FIGURES IN WRITTEN QUESTIONS
Written questions accept the same optional figure field as multiple choice:
  figure:{src:'img/name.svg', alt:'30+ characters describing the picture without giving the answer', caption:'optional'}
Draw graphs/diagrams yourself (never copy from exam papers); put the file in img/.

NEW FIELDS (added with the WJEC page)
  why:[a,b,c,d]  (multiple choice)  One short reason per option, in the SAME order as options[]. Shown after the student answers,
                 with a text label (Correct / Incorrect) as well as colour.
  table:{caption,columns:[...],rows:[[...],...]}   Data table shown under the question text (scrolls sideways on phones).
  answerFigure:{src,alt,caption}   A diagram shown ONLY after the answer is revealed (mechanisms, repeat units, worked graphs).
                 Use figure for the picture a student needs to see before answering; use answerFigure for anything that gives the answer away.
  validate.js checks all three (file exists, alt text, 4 why entries, table rows match columns).
  difficulty / skill / tier are optional labels and are not shown to students.

COURSE-CARD COUNTS
  node build-counts.js   writes counts.json (questions, multiple choice, written marks, topics per bank) so cards need not be typed by hand.
