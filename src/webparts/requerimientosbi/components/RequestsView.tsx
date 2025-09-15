import * as React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { DetailsList, IColumn, Link, PrimaryButton, Stack, Text } from '@fluentui/react';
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
    <Stack tokens={{ childrenGap: 12 }}>
      <Stack horizontal horizontalAlign="space-between">
        <Text variant="xLarge">Solicitudes</Text>
        <PrimaryButton text="Nuevo" iconProps={{ iconName: 'Add' }} onClick={onNew} />
      </Stack>

      <DetailsList items={items} columns={columns} setKey="reqs" />
      {loading && <Text>Cargando…</Text>}

      {selected && (
        <RequestDetailsModal
          context={context}
          requestId={selected.ID}
          onDismiss={() => setSelected(null)}
        />
      )}
    </Stack>
  );
}
