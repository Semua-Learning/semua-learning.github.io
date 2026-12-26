// Free quizzes: maths and Language Arts. Nothing is saved or sent; the parent chooses whether to share the score.
(function () {
  // [topic, question, choices, index of the right choice, how to work it out]
  var MATHS = {
    4: [
      ["multiplying", "23 × 14 = ?", ["115", "312", "322", "332"], 2, "23 × 10 = 230 and 23 × 4 = 92. Then 230 + 92 = 322."],
      ["adding money", "A book costs $45.50 and a pen costs $18.75. How much is that altogether?", ["$63.25", "$64.25", "$54.25", "$64.00"], 1, "Line up the decimal points and add: $45.50 + $18.75 = $64.25."],
      ["adding fractions", "2/8 + 3/8 = ?", ["5/16", "6/8", "1/8", "5/8"], 3, "The pieces are the same size, so add only the top numbers: 2 + 3 = 5. That's 5/8."],
      ["dividing", "96 ÷ 4 = ?", ["24", "21", "26", "14"], 0, "80 ÷ 4 = 20 and 16 ÷ 4 = 4. Then 20 + 4 = 24."],
      ["word problems", "There are 6 bags with 12 mangoes in each. Then 15 mangoes are given away. How many are left?", ["72", "57", "87", "33"], 1, "6 × 12 = 72 mangoes. Then 72 − 15 = 57."]
    ],
    5: [
      ["adding fractions", "1/2 + 1/3 = ?", ["2/5", "2/6", "5/6", "1/6"], 2, "Make the pieces the same size: 3/6 + 2/6 = 5/6."],
      ["fractions and decimals", "Which decimal is the same as 37/100?", ["0.37", "3.7", "0.037", "37.0"], 0, "37 hundredths is written 0.37."],
      ["rounding", "Round 3.68 to the nearest tenth.", ["3.6", "4.0", "3.0", "3.7"], 3, "The 8 hundredths is 5 or more, so 3.6 goes up to 3.7."],
      ["comparing decimals", "Which number is the smallest?", ["0.6", "0.58", "0.65", "0.7"], 1, "Give them the same number of places: 0.60, 0.58, 0.65, 0.70. The smallest is 0.58."],
      ["word problems", "A bus holds 48 children. How many buses are needed for 130 children?", ["2", "4", "3", "5"], 2, "Two buses hold 96, which isn't enough. Three buses hold 144, so 3 are needed."]
    ],
    6: [
      ["ratio", "2 : 3 = 10 : ?", ["11", "15", "12", "20"], 1, "2 × 5 = 10, so do the same to the other side: 3 × 5 = 15."],
      ["percentages", "What is 15% of 240?", ["24", "15", "48", "36"], 3, "10% is 24 and 5% is 12. Then 24 + 12 = 36."],
      ["mixed numbers", "3 1/3 × 12 = ?", ["40", "36", "39", "37"], 0, "3 × 12 = 36, and a third of 12 is 4. Then 36 + 4 = 40."],
      ["percentages and money", "A school bag costs $1,200. It is 25% off. What is the new price?", ["$1,175", "$300", "$900", "$950"], 2, "25% is a quarter: $1,200 ÷ 4 = $300 off. Then $1,200 − $300 = $900."],
      ["fractions of a number", "3/8 of 240 = ?", ["30", "80", "64", "90"], 3, "One eighth of 240 is 30. Three eighths is 3 × 30 = 90."]
    ]
  };
  var ARTS = {
    4: [
      ["working out new words", "\u201cThe arid land had no rain for months.\u201d What does arid mean?", ["very cold", "very dry", "very green", "very small"], 1, "The words around it help: no rain for months tells you the land is very dry."],
      ["reading between the lines", "\u201cTia came in and shook her wet umbrella.\u201d What was it like outside?", ["windy and dry", "hot and sunny", "rainy", "dark"], 2, "It doesn't say so, but a wet umbrella tells you it was raining."],
      ["past, present and future", "Choose the right word in Standard English: Yesterday I ___ to the shop.", ["go", "goes", "will go", "went"], 3, "Yesterday is in the past, so go becomes went."],
      ["capital letters and punctuation", "Which one is written correctly?", ["Where is my book?", "where is my book?", "Where is my book.", "Where is my Book?"], 0, "A sentence starts with a capital letter, and a question ends with a question mark. The word book doesn't need a capital here."],
      ["apostrophes", "The book belongs to Kai. Which one is written correctly?", ["Kais book", "Kai's book", "Kais' book", "Kai book"], 1, "Add an apostrophe and s to the owner's name: Kai's book."]
    ],
    5: [
      ["making the verb match", "Choose the right word in Standard English: The box of mangoes ___ heavy.", ["are", "were", "is", "am"], 2, "It's the box that is heavy. There is one box, so use is."],
      ["words with the same meaning", "Which word means nearly the same as enormous?", ["huge", "tiny", "quiet", "quick"], 0, "Enormous and huge both mean very, very big."],
      ["reported speech", "\u201cI am hungry,\u201d said Kai. Which one reports what he said?", ["Kai said that I am hungry.", "Kai said that he will hungry.", "Kai said, he was hungry?", "Kai said that he was hungry."], 3, "In reported speech, I becomes he and am becomes was. No speech marks are needed."],
      ["similes", "Which sentence has a simile?", ["Her smile was bright.", "Her smile was as bright as the sun.", "She smiled at the sun.", "The sun is bright today."], 1, "A simile compares two things using like or as: as bright as the sun."],
      ["finding the main idea", "\u201cBees carry pollen from flower to flower. This helps many plants to make fruits and seeds.\u201d What is the main idea?", ["Bees can sting.", "Flowers smell sweet.", "Bees help plants.", "Fruit is good for you."], 2, "Both sentences are about how bees help plants."]
    ],
    6: [
      ["fact and opinion", "Which one is an opinion?", ["Mangoes grow on trees.", "A mango has a seed.", "A mango is a fruit.", "Mangoes are the best fruit."], 3, "Best is what somebody thinks, and other people may not agree. The others are facts you can check."],
      ["prefixes", "Which beginning turns possible into not possible?", ["im-", "un-", "dis-", "re-"], 0, "The word is impossible. Im- means not here."],
      ["who, which and whose", "Choose the right word: The girl ___ won the race is my cousin.", ["which", "who", "whose", "what"], 1, "Use who for a person who does something. The girl won the race, so use who."],
      ["reading between the lines", "\u201cMr Brown sat at the bus stop. He looked at his watch, sighed and looked down the road again.\u201d What is most likely happening?", ["He has lost his watch.", "He is going for a walk.", "His bus is late.", "He has just got off a bus."], 2, "He keeps checking the time and the road, so he is probably waiting for a late bus."],
      ["making the verb match", "Choose the right word in Standard English: The team ___ its match every Friday.", ["play", "playing", "are playing", "plays"], 3, "Here the team is one group, and its shows that too. So use plays."]
    ]
  };
  window.QUIZ = MATHS; window.QUIZ_ARTS = ARTS;
  function el(tag, text, cls) { var e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; }
  function button(text, cls, fn) { var b = el("button", text, cls); b.type = "button"; b.onclick = fn; return b; }
  function quiz(id, Q, subject) {
  var box = document.getElementById(id);
  if (!box) return;
  var grade, n, score, tricky;
  function show(parts, focus) { box.replaceChildren.apply(box, parts); if (focus) { focus.tabIndex = -1; focus.focus(); } }
  function start() {
    var row = el("div", "", "row");
    [4, 5, 6].forEach(function (g) { row.append(button("Grade " + g, "btn", function () { grade = g; n = 0; score = 0; tricky = []; ask(); })); });
    show([el("p", "Which grade are you in?", "q"), row]);
  }
  function ask() {
    var q = Q[grade][n], h = el("p", q[1], "q"), row = el("div", "", "choices" + (q[2].some(function (c) { return c.length > 14; }) ? " long" : ""));
    q[2].forEach(function (c, i) { row.append(button(c, "choice", function () { answer(i, row); })); });
    show([el("p", "Grade " + grade + ", question " + (n + 1) + " of 5", "count"), h, row], h);
  }
  function answer(i, row) {
    var q = Q[grade][n], right = i === q[3];
    if (right) score++; else tricky.push(q[0]);
    Array.prototype.forEach.call(row.children, function (b, k) {
      b.disabled = true;
      if (k === q[3]) { b.classList.add("yes"); b.append(" ✓"); } else if (k === i) b.classList.add("no");
    });
    var f = el("p", (right ? "Yes, that's it! " : "Good try. ") + q[4], "say");
    box.append(f, button(n < 4 ? "Next question" : "See my score", "btn", function () { n++; if (n < 5) ask(); else end(); }));
    f.tabIndex = -1; f.focus();
  }
  function end() {
    var h = el("p", "You got " + score + " out of 5.", "q");
    var word = score === 5 ? "All five! Well done." : score >= 3 ? "Well done. You're getting there, likkle by likkle." : "Well done for trying. Every likkle step counts.";
    var msg = "Hello! My child is in Grade " + grade + " and got " + score + " out of 5 on your " + subject + " quiz.";
    if (tricky.length) msg += " The tricky part was: " + tricky.join(", ") + ".";
    msg += " I'd like to ask about lessons.";
    var a = el("a", "Send my score on WhatsApp", "btn");
    a.href = "https://wa.me/" + window.SITE.whatsapp + "?text=" + encodeURIComponent(msg); a.target = "_blank"; a.rel = "noopener";
    var row = el("div", "", "row"); row.append(a, button("Try again", "choice", start));
    var parts = [h, el("p", word)];
    if (tricky.length) parts.push(el("p", "To practise: " + tricky.join(", ") + "."));
    parts.push(el("p", "Parents: you'll see the message before it is sent. The first 15-minute check is free."), row);
    show(parts, h);
  }
  start();
  }
  quiz("quiz-box", MATHS, "maths");
  quiz("arts-box", ARTS, "Language Arts");
})();
