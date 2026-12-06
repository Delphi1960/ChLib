import React, { type ReactNode } from 'react';
import Layout from '@theme-original/Layout';
import type LayoutType from '@theme/Layout';
import type { WrapperProps } from '@docusaurus/types';
import { useColorMode } from '@docusaurus/theme-common';
import { ThemeProvider } from 'cherrylib-react-native';

type Props = WrapperProps<typeof LayoutType>;

function CherryThemeBridge({ children }: { children: ReactNode }) {
  const { colorMode } = useColorMode();
  return <ThemeProvider initialTheme={colorMode}>{children}</ThemeProvider>;
}

export default function LayoutWrapper({ children, ...props }: Props): ReactNode {
  return (
    <Layout {...props}>
      <CherryThemeBridge>{children}</CherryThemeBridge>
    </Layout>
  );
}
