import * as React from 'react';
import { useMemo, useState } from 'react';
import {
  Dialog, DialogFooter, DialogType, TextField, Dropdown, IDropdownOption,
  PrimaryButton, DefaultButton, Stack, Toggle, DatePicker, DayOfWeek
} from '@fluentui/react';
import { BiService } from './services/biService';
import type { NewRequestPayload } from './types';
import FieldSelector from './FieldSelector';

type Props = { context: any; onDismiss: () => void; onSaved: () => void };

const tipoOptions: IDropdownOption[] = [
  { key: 'Detalle', text: 'Detalle' },
  { key: 'Resumen', text: 'Resumen' },
];

export default function RequestFormModal({ context, onDismiss, onSaved }: Props) {
  const svc = useMemo(() => BiService(context), [context]);
  const [useRange, setUseRange] = useState(true);
  const [saving, setSaving] = useState(false);
  const [selectedFields, setSelectedFields] = useState<number[]>([]);
  const [form, setForm] = useState<NewRequestPayload>({
    Title: '',
    TipoRequerimiento: 'Detalle',
    Estado: 'Activo',
    FechaCorte: null,
    FechaInicio: null,
    FechaFin: null,
  });

  const onSave = async () => {
    setSaving(true);
    try {
      // Validación mínima
      if (!form.Title?.trim()) throw new Error('Ingrese un título');
      if (useRange && (!form.FechaInicio || !form.FechaFin)) throw new Error('Ingrese rango de fechas');
      if (!useRange && !form.FechaCorte) throw new Error('Ingrese fecha de corte');

      const requestId = await svc.createRequest(form);
      await svc.linkRequestFields(requestId, selectedFields);
      onSaved();
    } catch (e: any) {
      alert(`Error: ${e.message || e.toString()}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog
      hidden={false}
      minWidth={900}
      onDismiss={onDismiss}
      dialogContentProps={{ type: DialogType.largeHeader, title: 'Nuevo requerimiento' }}
    >
      <Stack tokens={{ childrenGap: 12 }}>
        <TextField label="Título" required value={form.Title}
          onChange={(_, v) => setForm(s => ({ ...s, Title: v || '' }))} />
        <TextField label="Objetivo" multiline rows={3} value={form.Objetivo || ''}
          onChange={(_, v) => setForm(s => ({ ...s, Objetivo: v || '' }))} />
        <Dropdown label="Tipo de requerimiento"
          options={tipoOptions}
          selectedKey={form.TipoRequerimiento}
          onChange={(_, o) => setForm(s => ({ ...s, TipoRequerimiento: (o?.key as string) || 'Detalle' }))} />

        <Toggle
          label="¿Usar rango de fechas?"
          inlineLabel
          checked={useRange}
          onChange={(_, c) => setUseRange(!!c)}
        />

        {useRange ? (
          <Stack horizontal tokens={{ childrenGap: 12 }}>
            <DatePicker label="Fecha inicio" firstDayOfWeek={DayOfWeek.Monday}
              value={form.FechaInicio || undefined}
              onSelectDate={(d) => setForm(s => ({ ...s, FechaInicio: d || null }))} />
            <DatePicker label="Fecha fin" firstDayOfWeek={DayOfWeek.Monday}
              value={form.FechaFin || undefined}
              onSelectDate={(d) => setForm(s => ({ ...s, FechaFin: d || null }))} />
          </Stack>
        ) : (
          <DatePicker label="Fecha corte" firstDayOfWeek={DayOfWeek.Monday}
            value={form.FechaCorte || undefined}
            onSelectDate={(d) => setForm(s => ({ ...s, FechaCorte: d || null }))} />
        )}

        <TextField label="Detalle de criterios" multiline rows={4} value={form.DetalleCriterios || ''}
          onChange={(_, v) => setForm(s => ({ ...s, DetalleCriterios: v || '' }))} />

        {/* Selector de campos del catálogo */}
        <FieldSelector context={context} value={selectedFields} onChange={setSelectedFields} />
      </Stack>

      <DialogFooter>
        <PrimaryButton text={saving ? 'Guardando…' : 'Guardar'} onClick={onSave} disabled={saving} />
        <DefaultButton text="Cancelar" onClick={onDismiss} disabled={saving} />
      </DialogFooter>
    </Dialog>
  );
}
