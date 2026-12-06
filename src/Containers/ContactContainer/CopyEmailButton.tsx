'use client';

import React, { useCallback, useState } from 'react';
import Icon from '../../Components/Common/Icon';
import Toast from '../../Components/Common/Toast';
import { copyEmail, type CopyResult } from '../../lib/copyEmail';

const CopyEmailButton: React.FC = () => {
  const [result, setResult] = useState<CopyResult | null>(null);
  const clearResult = useCallback(() => setResult(null), []);
  const copied = result?.tone === 'success';

  return (
    <>
      <button
        type="button"
        onClick={async () => setResult(await copyEmail())}
        aria-label={copied ? 'Email address copied' : 'Copy email address'}
        title={copied ? 'Copied' : 'Copy email address'}
        className="icon-btn icon-btn-outline"
        style={{ width: 44, height: 44, color: copied ? 'var(--accent)' : undefined }}
      >
        <Icon name={copied ? 'check' : 'copy'} />
      </button>
      <Toast message={result?.message ?? null} tone={result?.tone} onDone={clearResult} />
    </>
  );
};

export default CopyEmailButton;
