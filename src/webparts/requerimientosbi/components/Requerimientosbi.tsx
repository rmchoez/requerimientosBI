import * as React from 'react';
import { useMemo, useState } from 'react';
import { CommandBar, ICommandBarItemProps, Panel, PanelType, Nav, INavLinkGroup } from '@fluentui/react';
import { IRequerimientosbiProps } from './IRequerimientosbiProps';

import RequestsView from './RequestsView';
import RequestFormModal from './RequestFormModal';

const Requerimientosbi: React.FC<IRequerimientosbiProps> = ({ context }) => {
  const [isNavOpen, setIsNavOpen] = useState(true);
  const [showNew, setShowNew] = useState(false);
  const [route, setRoute] = useState<'solicitudes'>('solicitudes');

  const items: ICommandBarItemProps[] = useMemo(() => ([
    { key: 'menu', text: '', iconOnly: true, iconProps: { iconName: 'GlobalNavButton' }, onClick: () => setIsNavOpen(v => !v) },
    { key: 'title', text: 'Requerimientos BI', disabled: true },
    { key: 'new', text: 'Nuevo', iconProps: { iconName: 'Add' }, onClick: () => setShowNew(true) }
  ]), []);

  const groups: INavLinkGroup[] = [
    {
      links: [
        { key: 'solicitudes', name: 'Solicitudes', icon: 'ViewList', url: '#' }, // url requerido por INavLink
      ],
    },
  ];

  return (
    <div style={{ padding: 12 }}>
      <CommandBar items={items} ariaLabel="Header" />
      <div style={{ display: 'flex', gap: 12 }}>
        <Panel
          isOpen={isNavOpen}
          onDismiss={() => setIsNavOpen(false)}
          type={PanelType.custom}
          customWidth="260px"
          isLightDismiss
          hasCloseButton={false}
        >
          <Nav
            selectedKey={route}
            groups={groups}
            onLinkClick={(ev, item) => {
              ev?.preventDefault();        // evita navegar a '#'
              if (item) setRoute(item.key as any);
            }}
          />
        </Panel>

        <div style={{ flex: 1 }}>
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
  );
};

export default Requerimientosbi;
