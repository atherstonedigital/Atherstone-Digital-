'use client';

import * as React from 'react';

import { Button } from '@/components/ui/button';

/** Opens the browser's print dialog, where "Save as PDF" is one of the printers. Screen only. */
export function PrintButton({ label }: { label: string }) {
  return (
    <Button type="button" variant="secondary" onClick={() => window.print()}>
      {label}
    </Button>
  );
}
