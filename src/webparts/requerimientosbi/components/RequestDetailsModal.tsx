import * as React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { Dialog, DialogFooter, DialogType, DefaultButton, Stack, Text } from '@fluentui/react';
import { BiService } from './services/biService';
import type {RequestItem} from './types';

type Props = { context: any; requestId: number; onDismiss: () => void };

export default function RequestDetailsModal({ context, requestId, onDismiss }: Props) {
  const svc = useMemo(() => BiService(context), [context]);
  const [item, setItem] = useState<RequestItem | null>(null);

  useEffect(() => {
    svc.getRequestById(requestId).then(setItem);
  }, [requestId]);

  return (
    <Dialog
      hidden={!item}
      onDismiss={onDismiss}
      dialogContentProps={{ type: DialogType.largeHeader, title: `Detalle del requerimiento #${requestId}` }}
      minWidth={720}
    >
      {item && (
        <Stack tokens={{ childrenGap: 8 }}>
          <Text><b>Título:</b> {item.Title}</Text>
          <Text><b>Objetivo:</b> {item.Objetivo || '–'}</Text>
          <Text><b>Tipo:</b> {item.TipoRequerimiento || '–'}</Text>
          <Text><b>Fecha corte:</b> {item.FechaCorte || '–'}</Text>
          <Text><b>Fecha inicio:</b> {item.FechaInicio || '–'}</Text>
          <Text><b>Fecha fin:</b> {item.FechaFin || '–'}</Text>
          <Text><b>Detalle criterios:</b> {item.DetalleCriterios || '–'}</Text>
          <Text><b>Estado:</b> {item.Estado || '–'}</Text>
        </Stack>
      )}
      <DialogFooter>
        <DefaultButton onClick={onDismiss} text="Cerrar" />
      </DialogFooter>
    </Dialog>
  );
}
