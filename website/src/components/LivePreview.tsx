import React, { type ReactNode } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';
import { useColorMode } from '@docusaurus/theme-common';
import { ThemeProvider } from 'cherrylib-react-native';

export interface LivePreviewProps {
  children: ReactNode;
  title?: string;
  description?: string;
  maxWidth?: number;
  minHeight?: number;
}

function ThemedBox({
  children,
  title,
  description,
  maxWidth = 420,
  minHeight = 88,
}: LivePreviewProps) {
  const { colorMode } = useColorMode();
  const hasHeader = Boolean(title || description);

  return (
    <ThemeProvider initialTheme={colorMode}>
      <div
        data-cherry-preview=""
        style={{
          border: '1px solid var(--ifm-color-emphasis-300)',
          borderRadius: 12,
          marginBottom: 12,
          overflow: 'hidden',
          background: 'var(--ifm-background-surface-color)',
        }}
      >
        {hasHeader && (
          <div
            style={{
              padding: '12px 20px',
              borderBottom: '1px solid var(--ifm-color-emphasis-200)',
            }}
          >
            {title && (
              <div style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.35 }}>{title}</div>
            )}
            {description && (
              <div
                style={{
                  fontSize: 13,
                  color: 'var(--ifm-color-emphasis-700)',
                  marginTop: title ? 4 : 0,
                  lineHeight: 1.45,
                }}
              >
                {description}
              </div>
            )}
          </div>
        )}

        <div
          style={{
            padding: '20px 24px',
            minHeight,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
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
