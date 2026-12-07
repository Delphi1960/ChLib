import React, { type ReactNode } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';

export interface LivePreviewProps {
  children: ReactNode;
  title?: string;
  description?: string;
  maxWidth?: number;
  minHeight?: number;
}

function PreviewBox({
  children,
  title,
  description,
  maxWidth = 640,
  minHeight = 88,
}: LivePreviewProps) {
  const hasHeader = Boolean(title || description);

  return (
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
        data-cherry-preview-body=""
        style={{
          minHeight,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          data-cherry-preview-inner=""
          style={{
            width: '100%',
            maxWidth,
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {children}
        </div>
      </div>
    </div>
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
      {() => <PreviewBox {...props} />}
    </BrowserOnly>
  );
}
