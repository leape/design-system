import { useState } from 'react';
import { Button } from '../../src/ui/button.js';
import { Loader } from '../../src/ui/loader.js';
import { Demo } from '../layout.js';

export default function LoaderPage() {
  const [saving, setSaving] = useState(false);
  return (
    <>
      <Demo title="Next to visible text">
        <Loader>Loading entries …</Loader>
      </Demo>
      <Demo title="In a button">
        <Button aria-disabled="true">
          <Loader />
          Saving …
        </Button>
      </Demo>
      <Demo title="Announced when loading starts and ends">
        <div className="pg-row">
          <Button variant="outline" onClick={() => setSaving(!saving)}>
            {saving ? 'Finish' : 'Start'}
          </Button>
          <div role="status">{saving ? <Loader variant="dots">Saving …</Loader> : 'Saved'}</div>
        </div>
      </Demo>
    </>
  );
}
