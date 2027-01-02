import { Comparison, Demo } from '../layout.js';

const roles = [
  ['display-lg', 'Small things, done well'],
  ['display-md', 'A design system for small products'],
  ['heading-lg', 'What we learned'],
  ['heading-md', 'Sizes and distances'],
  ['heading-sm', 'Delete entry?'],
  ['heading-xs', 'Tuesday, 14 January'],
  ['body-lg', 'The introduction says in one or two sentences what it is about.'],
  ['body-md', 'Running text carries most of a page and has to read calmly over many lines.'],
  ['body-sm', 'Secondary text explains a field or adds to a card.'],
  ['label-md', 'Save changes'],
  ['label-sm', 'History'],
  ['eyebrow', 'Result'],
  ['caption', 'Source: own survey, December 2026'],
] as const;

export default function TextPage() {
  return (
    <>
      <Comparison title="All roles">
        <div className="pg-stack">
          {roles.map(([role, text]) => (
            <div key={role} className="pg-text-role">
              <code>{role}</code>
              <p className={`ds-text-${role}`}>{text}</p>
            </div>
          ))}
        </div>
      </Comparison>
      <Demo title="On a page">
        <div className="pg-stack">
          <p className="ds-text-eyebrow">Case study</p>
          <h4 className="ds-text-display-md">A design system for small products</h4>
          <p className="ds-text-body-lg">What it is about, in one or two sentences.</p>
          <p className="ds-text-caption">Updated in January 2027</p>
        </div>
      </Demo>
      <Demo title="Key figure">
        <div>
          <p className="ds-text-heading-lg">12</p>
          <p className="ds-text-body-sm">Interviews</p>
          <p className="ds-text-caption">Own survey, December 2026</p>
        </div>
      </Demo>
    </>
  );
}
