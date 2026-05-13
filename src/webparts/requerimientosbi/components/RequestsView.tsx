import * as React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { DetailsList, IColumn, Link, PrimaryButton, Text } from '@fluentui/react';
import { BiService } from './services/biService';
import type { RequestItem } from './types';
import RequestDetailsModal from './RequestDetailsModal';

type Props = { context: any; onNew: () => void };

export default function RequestsView({ context, onNew }: Props) {
  const svc = useMemo(() => BiService(context), [context]);
  const [items, setItems] = useState<RequestItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<RequestItem | null>(null);

  const load = async () => {
    setLoading(true);
    const data = await svc.getRequests();
    setItems(data);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const columns: IColumn[] = [
    { key: 'colId', name: 'ID', fieldName: 'ID', minWidth: 60, maxWidth: 80,
      onRender: (it: RequestItem) => <Link onClick={() => setSelected(it)}>{it.ID}</Link> },
    { key: 'colTitle', name: 'Título', fieldName: 'Title', minWidth: 180, maxWidth: 280 },
    { key: 'colObj', name: 'Objetivo', fieldName: 'Objetivo', minWidth: 220, maxWidth: 420 },
    { key: 'colTipo', name: 'Tipo', fieldName: 'TipoRequerimiento', minWidth: 100, maxWidth: 130 },
    { key: 'colFIni', name: 'FechaInicio', fieldName: 'FechaInicio', minWidth: 110, maxWidth: 140 },
    { key: 'colFFin', name: 'FechaFin', fieldName: 'FechaFin', minWidth: 110, maxWidth: 140 },
    { key: 'colEstado', name: 'Estado', fieldName: 'Estado', minWidth: 90, maxWidth: 110 },
    { key: 'colMore', name: '', minWidth: 80, maxWidth: 100,
      onRender: (it: RequestItem) => <Link onClick={() => setSelected(it)}>Ver más</Link> },
  ];

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      gap: 16
    }}>
      {/* Header de la sección */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 12
      }}>
        <Text variant="xLarge" style={{ fontWeight: 600, color: '#152342' }}>
          Solicitudes
        </Text>
        <PrimaryButton
          text="Nuevo Requerimiento"
          iconProps={{ iconName: 'Add' }}
          onClick={onNew}
          styles={{
            root: {
              backgroundColor: '#152342',
              borderColor: '#152342',
              minWidth: 160,
            },
            rootHovered: {
              backgroundColor: '#002f87',
              borderColor: '#002f87',
            },
            rootPressed: {
              backgroundColor: '#001f5c',
              borderColor: '#001f5c',
            }
          }}
        />
      </div>

      {/* Tabla con scroll */}
      <div style={{
        flex: 1,
        overflow: 'auto',
        border: '1px solid #e1dfdd',
        borderRadius: 4,
        backgroundColor: '#ffffff'
      }}>
        {loading ? (
          <div style={{ padding: 24, textAlign: 'center' }}>
            <Text>Cargando…</Text>
          </div>
        ) : (
          <DetailsList
            items={items}
            columns={columns}
            setKey="reqs"
            layoutMode={1} // FixedColumns
            isHeaderVisible={true}
          />
        )}
      </div>

      {selected && (
        <RequestDetailsModal
          context={context}
          requestId={selected.ID}
          onDismiss={() => setSelected(null)}
        />
      )}
    </div>
  );
}
