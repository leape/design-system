import { useId, useState } from 'react';
import { Input } from '../src/ui/input.js';
import { Label } from '../src/ui/label.js';
import { SegmentedControl } from '../src/ui/segmented-control.js';
import { Select } from '../src/ui/select.js';
import { Switch } from '../src/ui/switch.js';
import { codeColors } from './code-colors.js';
import { initialValues, type Config, type Control } from './configs.js';
import { CopyButton } from './copy-button.js';
import { codeText, printExample, renderJsx } from './jsx-code.js';

/** Live preview with its properties and the matching code. */
export function Configurator({ title, config }: { title: string; config: Config }) {
  const [values, setValues] = useState(() => initialValues(config));
  const node = config.build(values);
  const tokens = printExample(node);
  const source = codeText(tokens);

  return (
    <div className="pg-config" role="group" aria-label={`Configure ${title}`} data-config>
      <div
        className="pg-config-stage"
        data-config-stage
        // Example links lead nowhere
        onClickCapture={(event) => {
          if ((event.target as Element).closest('a')) event.preventDefault();
        }}
      >
        {/* A new key per code applies start values such as defaultPressed */}
        <div key={source} className={config.wide ? 'pg-stack' : undefined}>
          {renderJsx(node)}
        </div>
      </div>
      <div className="pg-config-controls">
        {Object.entries(config.controls).map(([name, control]) => (
          <Field
            key={name}
            control={control}
            value={values[name]!}
            onChange={(value) => setValues((current) => ({ ...current, [name]: value }))}
          />
        ))}
      </div>
      <div className="pg-config-code">
        <pre className="pg-code" tabIndex={0} aria-label={`Code: ${title}`}>
          <code>
            {tokens.map(({ text, color }, index) => (
              <span key={index} style={{ color: codeColors[color] }}>
                {text}
              </span>
            ))}
          </code>
        </pre>
        <CopyButton label={title} source={source} className="pg-config-copy" />
      </div>
    </div>
  );
}

type FieldProps = {
  control: Control;
  value: string | boolean;
  onChange: (value: string | boolean) => void;
};

function Field({ control, value, onChange }: FieldProps) {
  const id = useId();
  const { label } = control;
  if (control.type === 'switch') {
    return (
      <div className="pg-config-field pg-config-field--inline">
        <Label htmlFor={id}>{label}</Label>
        <Switch id={id} checked={value === true} onCheckedChange={onChange} />
      </div>
    );
  }
  if (control.type === 'text') {
    return (
      <div className="pg-config-field">
        <Label htmlFor={id}>{label}</Label>
        <Input id={id} value={String(value)} onChange={(event) => onChange(event.target.value)} />
      </div>
    );
  }
  // A few short options stay visible, others go into a select
  if (control.options.length <= 3 && control.options.every((option) => option.length < 10)) {
    return (
      <div className="pg-config-field">
        <span className="ds-label" aria-hidden="true">
          {label}
        </span>
        <SegmentedControl
          aria-label={label}
          items={control.options.map((option) => ({ value: option, label: option }))}
          value={String(value)}
          onValueChange={onChange}
        />
      </div>
    );
  }
  return (
    <div className="pg-config-field">
      <Label htmlFor={id}>{label}</Label>
      <Select id={id} value={String(value)} onChange={(event) => onChange(event.target.value)}>
        {control.options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </Select>
    </div>
  );
}
