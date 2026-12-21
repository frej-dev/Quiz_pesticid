# Pesticidquizzen
A small quiz game made with JavaScript to embed on a Squarespace site. <br/>
The game is in Danish and tests how much readers remember about pesticides in farming, in food and in the environment.

## Features
- 10 multiple-choice questions with one correct answer each
- Instant feedback: the chosen answer turns green or red, the correct answer is always shown, and a short explanation appears where there is one
- Progress bar and running score
- End screen with an animated score ring and a right/wrong overview of every question
- Works on mobile and desktop, and respects the visitor's "reduce motion" setting

## Usage
You can run the game by opening 'index.html' in any modern browser. <br/>
The game is hosted with GitHub Pages and can be embedded on any Squarespace site with a code block containing an iframe pointing to the github.io link - tutorial not provided

## Editing the questions
All questions live in the `questions` array at the top of 'script.js'. Each question looks like this:

```js
{
    text: "The question",
    explanation: "Optional text shown after answering (leave empty for none)",
    options: [
        { name: "Answer A", true: false },
        { name: "Answer B", true: true },   // the correct answer
        { name: "Answer C", true: false },
    ]
},
```

Up to four options per question are supported. The total number of questions updates automatically.

## Files
- `index.html` - page structure and the start/quiz/end screens
- `script.js` - questions and game logic
- `style.css` - styling and animations
- `fonts/bloc.otf` - title font (not included in this license, see below)
- `images/favicon.ico` - favicon

## License
Copyright (c) Frej (OzzGott), 2026

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to use,
copy, modify, and distribute the Software for any purpose, subject to the following conditions:
<br/>
You must give credit to Frej and developer OzzGott.

THE AUTHOR SHALL NOT BE LIABLE FOR ANY CLAIM, DAMAGES, OR OTHER LIABILITY ARISING FROM THE USE OF THIS SOFTWARE.
