import { useState } from 'react';
import { Button } from '../../src/ui/button.js';
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  type ToastVariant,
} from '../../src/ui/toast.js';
import { Demo } from '../layout.js';

type Shown = { id: number; variant: ToastVariant };

/**
 * Products render ToastProvider and ToastViewport once at the app root; this page keeps
 * its own so it works on its own and on the CSP page.
 */
export default function ToastPage() {
  const [toasts, setToasts] = useState<Shown[]>([]);
  function show(variant: ToastVariant) {
    setToasts((current) => [...current, { id: (current.at(-1)?.id ?? 0) + 1, variant }]);
  }
  return (
    <ToastProvider>
      <Demo title="Variants">
        <Button variant="outline" onClick={() => show('default')}>
          Show toast
        </Button>
        <Button variant="outline" onClick={() => show('destructive')}>
          Show destructive toast
        </Button>
      </Demo>
      {toasts.map(({ id, variant }) =>
        variant === 'destructive' ? (
          <Toast key={id} variant="destructive">
            <ToastTitle>Could not save</ToastTitle>
            <ToastDescription>Check the connection and try again.</ToastDescription>
            <ToastAction altText="Save again from the entry menu">Retry</ToastAction>
            <ToastClose />
          </Toast>
        ) : (
          <Toast key={id}>
            <ToastTitle>Entry saved</ToastTitle>
            <ToastDescription>Mood: calm, 08:30</ToastDescription>
            <ToastAction altText="Undo from the entry menu">Undo</ToastAction>
            <ToastClose />
          </Toast>
        ),
      )}
      <ToastViewport />
    </ToastProvider>
  );
}
