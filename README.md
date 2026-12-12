# Paying Attention — How Machines Learned Where to Look

An interactive web app for a 75-minute undergraduate lecture on attention mechanisms, by Prof Dong-Hai.
It follows one thread through three papers: from the one-vector bottleneck of early sequence-to-sequence models, to soft
alignment, to queries, keys and values, to self-attention and multi-head attention, to BERT.

## What is inside

- **Seven levels**, one per lecture part plus the lab. Each level asks one question, starts with a "Predict first" guess,
  explains the idea, and has an interactive widget, a "Stop and think" question and a checkpoint quiz.
- **An "Unlock all levels" switch**, on by default. Turn it off for guided mode, where each passed checkpoint unlocks the
  next level.
- **Materials**, readable inside the app: the lecture notes, the 20 slides with their speaker notes, and the Python lab.
- **Downloads**: the notes (`.pdf`, `.docx`), the slides (`.pdf`, `.pptx`) and the lab notebook (`lab.ipynb`).
- Progress is saved in the browser, and the app works offline after the first visit.

| Level | Minutes | The question |
| --- | --- | --- |
| 1 The one-vector trap | 0–10 | Why does one vector fail? |
| 2 Soft alignment | 10–25 | How do we look back? |
| 3 Q, K, V and the square root | 25–45 | How do we look up fast? |
| 4 Self-attention, heads and order | 45–58 | How do all words talk at once? |
| 5 BERT: fill in the blank | 58–68 | How do we read both ways? |
| 6 Results and the takeaway | 68–75 | What did it buy? |
| 7 The lab | — | Seven NumPy exercises, A to G, each with a check cell |

## Run it

The app is plain HTML, CSS and JavaScript with no build step and no external libraries. Serve the folder over http
(opening `index.html` from disk works too, without offline mode):

```
python -m http.server 8765
```

Then open <http://localhost:8765>.

## The lab

`materials/lab.ipynb` is the student notebook: fill in each `TODO`, then run the check cell below it. Open it in Jupyter,
VS Code or Google Colab; it needs NumPy only. The solutions are not published here.

## Sources

- Bahdanau, Cho and Bengio (2015), *Neural Machine Translation by Jointly Learning to Align and Translate*,
  [arXiv:1409.0473](https://arxiv.org/abs/1409.0473)
- Vaswani et al. (2017), *Attention Is All You Need*, [arXiv:1706.03762](https://arxiv.org/abs/1706.03762)
- Devlin et al. (2018), *BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding*,
  [arXiv:1810.04805](https://arxiv.org/abs/1810.04805)

Every number in the app, the notes and the lab comes from these papers or from small worked examples computed from them.

## Licence

Apache License 2.0 — see [LICENSE](LICENSE).
