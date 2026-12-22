'use client';

// Port of BaseInput.vue (scope data-v-8910626f) — text input / textarea field with animated
// placeholder. Validation is done by StringTune's form module via `string-input` attributes.
// The root's `-active` class is toggled imperatively because StringForm also toggles
// -error/-invalid/-valid on it.
import { CSSProperties, useEffect, useRef, useState } from 'react';
import { bus } from '@/lib/bus';
import VTransition from '../app/VTransition';
import { sc, Scope } from './Base';

type Props = {
  cols?: string;
  name?: string;
  name1?: string;
  name2?: string;
  itsPlaceholder?: string;
  forID?: string;
  isTextarea?: boolean;
  min?: boolean;
  stringRules?: string;
  stringKey?: string;
  inputMode?: 'text' | 'email' | 'tel';
  autoComplete?: string;
  className?: string;
  style?: CSSProperties;
  scope?: Scope;
  /** Text already in the field when it mounts. */
  initial?: string;
  'string-input'?: string;
};

const V = { 'data-v-8910626f': '' };

export default function BaseInput({ cols = '1', name, name1, name2, itsPlaceholder, forID, isTextarea, min, stringRules, stringKey, inputMode, autoComplete, className, style, scope, initial = '', ...rest }: Props) {
  const [value, setValue] = useState(initial);
  const [focused, setFocused] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    root.current?.classList.toggle('-active', focused || value.length > 0);
  }, [focused, value]);

  useEffect(() => {
    const offTry = bus.on('form-try-send', () => setFocused(false));
    const offSend = bus.on('form-send', () => setValue(''));
    return () => { offTry(); offSend(); };
  }, []);

  const labelCls = !isTextarea ? (min ? '-hm' : '-hp -m-hm') : min ? '-h6 -m-hp' : '-h4 -m-hp';
  const phCls = !isTextarea ? (min ? '-h5 -m-h6' : '-h2 -m-h6') : min ? '-h6 -m-h6' : '-h4 -m-h6';
  const inputName = stringKey || '';

  return (
    <div
      ref={root}
      className={['field', className].filter(Boolean).join(' ')}
      style={{ '--columns': cols, ...style } as CSSProperties}
      string-input={rest['string-input']}
      {...sc(scope)}
      {...V}
    >
      {name ? (
        <label className={labelCls} htmlFor={forID} {...V}>
          {name}
        </label>
      ) : null}
      {name1 || name2 ? (
        <label className={labelCls} htmlFor={forID} {...V}>
          {name1 ? <span {...V}>{name1}</span> : null}
          {name2 ? <span {...V}>{name2}</span> : null}
        </label>
      ) : null}
      <VTransition show={value.length === 0} name="-t-placeholder" duration={3000}>
        <span className={`placeholder ${phCls}`} {...V}>
          {itsPlaceholder}
        </span>
      </VTransition>
      {isTextarea ? (
        <textarea
          className={min ? '-h6' : '-h4 -m-h6'}
          rows={4}
          id={forID}
          name={inputName}
          placeholder=""
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          string-input={stringRules}
          {...V}
        />
      ) : (
        <input
          className={min ? '-h5 -m-h6' : '-h2 -m-h6'}
          id={forID}
          type="text"
          inputMode={inputMode}
          autoComplete={autoComplete}
          name={inputName}
          placeholder=""
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          title="error"
          string-input={stringRules}
          {...V}
        />
      )}
      <div className="string-errors -mm -m-mm validation" string-input={stringKey ? `error[${stringKey}]` : undefined} {...V} />
    </div>
  );
}
