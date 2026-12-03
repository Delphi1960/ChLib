import React, { type ReactNode } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import { useColorMode } from '@docusaurus/theme-common';
import { ThemeProvider } from 'cherrylib-react-native';

export interface LivePreviewProps {
  children: ReactNode;
  maxWidth?: number;
  minHeight?: number;
}

function ThemedBox({ children, maxWidth = 420, minHeight = 88 }: LivePreviewProps) {
  const { colorMode } = useColorMode();

  return (
    <ThemeProvider initialTheme={colorMode}>
      <div
        style={{
          border: '1px solid var(--ifm-color-emphasis-300)',
          borderRadius: 12,
          padding: '20px 24px',
          marginBottom: 12,
          minHeight,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'var(--ifm-background-surface-color)',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {children}
        </div>
      </div>
    </ThemeProvider>
  );
}

export default function LivePreview(props: LivePreviewProps) {
  return (
    <BrowserOnly
      fallback={
        <div
          style={{
            border: '1px solid var(--ifm-color-emphasis-300)',
            borderRadius: 12,
            padding: 20,
            marginBottom: 12,
            textAlign: 'center',
          }}
        >
          Загрузка примера…
        </div>
      }
    >
      {() => <ThemedBox {...props} />}
    </BrowserOnly>
  );
}
