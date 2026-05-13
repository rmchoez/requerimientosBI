import * as React from 'react';
import { useState } from 'react';
import { Panel, PanelType, Nav, INavLinkGroup, ThemeProvider, createTheme } from '@fluentui/react';
import { IRequerimientosbiProps } from './IRequerimientosbiProps';

import RequestsView from './RequestsView';
import RequestFormModal from './RequestFormModal';

// Tema personalizado con colores corporativos
const customTheme = createTheme({
  palette: {
    themePrimary: '#152342',
    themeLighterAlt: '#f2f3f5',
    themeLighter: '#cdd0d7',
    themeLight: '#a5abb6',
    themeTertiary: '#5d6373',
    themeSecondary: '#2a3650',
    themeDarkAlt: '#13203b',
    themeDark: '#101b32',
    themeDarker: '#0c1425',
    neutralLighterAlt: '#faf9f8',
    neutralLighter: '#f3f2f1',
    neutralLight: '#edebe9',
    neutralQuaternaryAlt: '#e1dfdd',
    neutralQuaternary: '#d0d0d0',
    neutralTertiaryAlt: '#c8c6c4',
    neutralTertiary: '#a19f9d',
    neutralSecondary: '#605e5c',
    neutralPrimaryAlt: '#3b3a39',
    neutralPrimary: '#323130',
    neutralDark: '#201f1e',
    black: '#000000',
    white: '#ffffff',
    // Colores de acento para links y elementos interactivos
    accent: '#4381fb',
  },
  semanticColors: {
    link: '#4381fb',
    linkHovered: '#002f87',
    bodyText: '#152342',
    buttonBackground: '#152342',
    buttonBackgroundHovered: '#002f87',
    buttonBackgroundPressed: '#001f5c',
    buttonText: '#ffffff',
    primaryButtonBackground: '#152342',
    primaryButtonBackgroundHovered: '#002f87',
    primaryButtonBackgroundPressed: '#001f5c',
    primaryButtonText: '#ffffff',
    accentButtonBackground: '#4381fb',
  },
});

const Requerimientosbi: React.FC<IRequerimientosbiProps> = ({ context }) => {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [route, setRoute] = useState<'solicitudes'>('solicitudes');

  const groups: INavLinkGroup[] = [
    {
      links: [
        { key: 'solicitudes', name: 'Solicitudes', icon: 'ViewList', url: '#' },
      ],
    },
  ];

  return (
    <ThemeProvider theme={customTheme}>
      <div style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* Header con color principal */}
        <div className="app-header" style={{
          backgroundColor: '#152342',
          color: '#ffffff',
          padding: '16px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          flexShrink: 0
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              onClick={() => setIsNavOpen(v => !v)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#ffffff',
                cursor: 'pointer',
                padding: 8,
                display: 'flex',
                alignItems: 'center',
                fontSize: 20
              }}
              title="Menú"
            >
              ☰
            </button>
            <h1 style={{
              margin: 0,
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: '0.5px'
            }}>
              Requerimientos BI
            </h1>
          </div>
        </div>

        {/* Contenido principal */}
        <div style={{
          flex: 1,
          display: 'flex',
          overflow: 'hidden',
          position: 'relative'
        }}>
          {/* Panel de navegación flotante (solo visible si isNavOpen es true) */}
          <Panel
            isOpen={isNavOpen}
            onDismiss={() => setIsNavOpen(false)}
            type={PanelType.custom}
            customWidth="260px"
            isLightDismiss
            hasCloseButton={true}
            headerText="Navegación"
          >
            <Nav
              selectedKey={route}
              groups={groups}
              onLinkClick={(ev, item) => {
                ev?.preventDefault();
                if (item) setRoute(item.key as any);
                setIsNavOpen(false);
              }}
            />
          </Panel>

          {/* Área de contenido */}
          <div className="content-area" style={{
            flex: 1,
            padding: '24px',
            overflow: 'auto',
            maxWidth: '100%'
          }}>
            {route === 'solicitudes' && (
              <RequestsView context={context} onNew={() => setShowNew(true)} />
            )}
          </div>
        </div>

        {showNew && (
          <RequestFormModal
            context={context}
            onDismiss={() => setShowNew(false)}
            onSaved={() => setShowNew(false)}
          />
        )}
      </div>
    </ThemeProvider>
  );
};

export default Requerimientosbi;
