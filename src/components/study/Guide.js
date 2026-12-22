'use client';

import Dialog from './Dialog';
import s from './study.module.css';

const ROWS = [
  ['Ferritin: stored iron', 'Automatic. “Term: meaning” becomes a card.'],
  ['Treatment\n  • Hydroxyurea\n  • Transfusion', 'Automatic. A clinical heading with bullets under it becomes a list card, like “Sickle cell disease: treatment?”'],
  ['What triggers a crisis?\n  • Cold\n  • Dehydration', 'Automatic. A question with bullets under it.'],
  ['HbF >> blocks sickling', 'One-way card. You see the left side and recall the right.'],
  ['EPO :: hormone that raises red cells', 'Two cards, one in each direction.'],
  ['{{Penicillin}} until age 5', 'Fill in the blank. Select a word and press { to hide it.'],
];
const KEYS = [['Tab / Shift Tab', 'Indent or outdent'], ['Alt ↑ ↓', 'Move a line'], ['/', 'Headings, to-dos and more'], ['[[', 'Link to another note'], ['⌘ or Ctrl + B, I', 'Bold, italic'], ['⌘ or Ctrl + Shift + H', 'Highlight'], ['⌘ or Ctrl + .', 'Fold or unfold'], ['⌘ or Ctrl + Z', 'Undo']];

export default function Guide({ onClose }) {
  return (
    <Dialog title="How cards work" onClose={onClose} wide>
      <p className={s.muted}>Write notes as an outline. Study Hall makes the flashcards. The number at the end of a line shows how many cards it makes; click it to turn them off.</p>
      <div className={s.guide}>{ROWS.map(([a, b]) => <div key={a}><pre>{a}</pre><p>{b}</p></div>)}</div>
      <p className={s.fine}>Leave a space on both sides of &gt;&gt; and ::. Gene fusions like BCR::ABL1 stay as you typed them.</p>
      <h3 className={s.pickHead}>When cards come back</h3>
      <p className={s.muted}>Each card returns just before you would forget it. Topics where you miss questions, cases or cards come back sooner, and strong topics wait longer. Scores from the Question of the Day, cases, simulations, lessons, Atlas checks, check-ups and tests you log all count.</p>
      <h3 className={s.pickHead}>Shortcuts</h3>
      <dl className={s.keys}>{KEYS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </Dialog>
  );
}
