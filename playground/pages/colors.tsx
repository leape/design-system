import { Demo } from '../layout.js';

const ROLES = ['neutral', 'primary', 'info', 'success', 'warning', 'critical'];
const MATERIALS = [
  'filled-1',
  'filled-2',
  'inverted',
  'vibrant',
  'origin',
  'outlined',
  'semi-transparent',
  'transparent',
];

/** Colour tokens (docs/colors.md). `.pg-tone-surface` in playground.css reads them. */
export default function ColorsPage() {
  return (
    <>
      <Demo title="Roles">
        {ROLES.map((role) => (
          <div
            key={role}
            className="pg-tone-surface"
            data-ds-color={role}
            data-ds-material="origin"
          >
            {role}
          </div>
        ))}
      </Demo>
      <Demo title="Materials">
        {MATERIALS.map((material) => (
          <div
            key={material}
            className="pg-tone-surface"
            data-ds-color="turquoise"
            data-ds-material={material}
          >
            {material}
            <span className="pg-tone-accent">Text in the colour</span>
          </div>
        ))}
      </Demo>
      <Demo title="Nesting">
        <div className="pg-tone-surface" data-ds-color="turquoise" data-ds-material="filled-1">
          <p>Turquoise area</p>
          <div className="pg-tone-surface" data-ds-material="filled-2">
            <p>Only the material changes, still turquoise</p>
            <div className="pg-tone-surface" data-ds-color="yellow">
              Only the colour changes, still filled-2
            </div>
          </div>
          <div className="pg-tone-surface" data-ds-color="blue" data-ds-material="origin">
            <p>Blue</p>
            <div
              className="pg-tone-surface"
              data-ds-color="yellow"
              data-ds-material="semi-transparent"
            >
              An overlay keeps the text of the surface
            </div>
          </div>
        </div>
        <p className="pg-note">
          The box reads --ds-color-bg, --ds-color-text and --ds-color-line. The design system
          components do not use these tokens yet.
        </p>
      </Demo>
    </>
  );
}
