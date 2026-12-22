// Medical note templates. Empty headings make no cards; as soon as a student adds
// bullets under one, it becomes a card.
export const TEMPLATES = [
  { id: 'blank', name: 'Blank outline', icon: 'pen', note: 'Start from scratch', md: '- ' },
  { id: 'disease', name: 'Disease', icon: 'stethoscope', note: 'Cause to treatment', title: 'New condition',
    md: '## Definition\n- \n## Pathophysiology\n- \n## Risk factors\n- \n## Signs and symptoms\n- \n## Workup\n- \n## Treatment\n- \n## Complications\n- ' },
  { id: 'drug', name: 'Medicine', icon: 'flask', note: 'How it works and what to watch', title: 'New medicine',
    md: '- Class: \n- Mechanism of action: \n## Indications\n- \n## Side effects\n- \n## Contraindications\n- \n## Monitoring\n- ' },
  { id: 'anatomy', name: 'Anatomy', icon: 'heart', note: 'Where it is and what it does', title: 'New structure',
    md: '- Location: \n- Blood supply: \n- Innervation: \n## Function\n- \n## Layers\n- \n## What breaks\n- ' },
  { id: 'lab', name: 'Lab test', icon: 'drop', note: 'What high and low mean', title: 'New test',
    md: '- Definition: \n- Normal range: \n## High in\n- \n## Low in\n- ' },
  { id: 'microbe', name: 'Germ', icon: 'shield', note: 'Spread, signs and treatment', title: 'New organism',
    md: '- Classification: \n- Transmission: \n## Virulence factors\n- \n## Clinical features\n- \n## Treatment\n- \n## Prevention\n- ' },
];
