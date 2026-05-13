import * as React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { BiService } from './services/biService';
import { Checkbox, SearchBox, Stack, Text } from '@fluentui/react';
import type { FieldCatalogItem } from './types';

type Props = {
  context: any;
  value: number[];                 // IDs seleccionados
  onChange: (ids: number[]) => void;
};

export default function FieldSelector({ context, value, onChange }: Props) {
  const svc = useMemo(() => BiService(context), [context]);
  const [search, setSearch] = useState('');
  const [items, setItems] = useState<FieldCatalogItem[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const data = await svc.getFieldsCatalog(search);
    setItems(data);
    setLoading(false);
  };
  useEffect(() => { load(); }, [search]);

  const toggle = (id: number) => {
    if (value.includes(id)) onChange(value.filter(v => v !== id));
    else onChange([...value, id]);
  };

  return (
    <Stack tokens={{ childrenGap: 8 }}>
      <Text variant="large">Campos del catálogo</Text>
      <SearchBox placeholder="Buscar por nombre…" value={search} onChange={(_, v) => setSearch(v || '')} />
      {loading ? <Text>Cargando…</Text> : (
        <div style={{ maxHeight: 260, overflow: 'auto', border: '1px solid #d0d7e3', padding: 8 }}>
          {items.map(it => {
            const name = it.Nombre || it.Title;
            return (
              <div key={it.ID} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px dashed #e8ebf0' }}>
                <Checkbox label={`${name} ${it.TipoDato ? `(${it.TipoDato})` : ''}`} checked={value.includes(it.ID)} onChange={() => toggle(it.ID)} />
                {it.Descripcion && <span style={{ color: '#152342', fontSize: 12, opacity: 0.7 }}>{it.Descripcion}</span>}
              </div>
            );
          })}
          {!items.length && <Text>No hay resultados.</Text>}
        </div>
      )}
      {!!value.length && <Text>Seleccionados: {value.length}</Text>}
    </Stack>
  );
}
