import { getSP, LIST_FIELDS, LIST_REQ_FIELDS, LIST_REQUESTS } from './sp';
import type { FieldCatalogItem, NewRequestPayload, RequestItem } from '../types';

export const BiService = (context: any) => {
  const sp = getSP(context);

  const getRequests = async (): Promise<RequestItem[]> => {
    const select = [
      'ID','Title','Objetivo','TipoRequerimiento',
      'FechaCorte','FechaInicio','FechaFin',
      'DetalleCriterios','Estado','FechaCierre',
      'UsuarioAsignado/Id','UsuarioAsignado/Title'
    ];
    const expand = ['UsuarioAsignado'];
    const items = await sp.web.lists.getByTitle(LIST_REQUESTS).items
      .select(...select).expand(...expand).orderBy('ID', false)();
    return items as any;
  };

  const getRequestById = async (id: number): Promise<RequestItem> => {
    const item = await sp.web.lists.getByTitle(LIST_REQUESTS).items.getById(id)
      .select('*,UsuarioAsignado/Id,UsuarioAsignado/Title')
      .expand('UsuarioAsignado')();
    return item as any;
  };

  const getFieldsCatalog = async (search?: string): Promise<FieldCatalogItem[]> => {
    let qry = sp.web.lists.getByTitle(LIST_FIELDS).items.select('ID','Title','Nombre','TipoDato','Descripcion').top(5000);
    if (search && search.trim().length) {
      qry = qry.filter(`substringof('${search.replace(/'/g, "''")}',Title) or substringof('${search.replace(/'/g, "''")}',Nombre)`);
    }
    const items = await qry();
    return items as any;
  };

  const createRequest = async (payload: NewRequestPayload): Promise<number> => {
    const body: any = {
      Title: payload.Title,
      Objetivo: payload.Objetivo ?? '',
      TipoRequerimiento: payload.TipoRequerimiento ?? 'Detalle',
      DetalleCriterios: payload.DetalleCriterios ?? '',
      Estado: payload.Estado ?? 'Activo',
    };
    if (payload.FechaCorte) body.FechaCorte = payload.FechaCorte;
    if (payload.FechaInicio) body.FechaInicio = payload.FechaInicio;
    if (payload.FechaFin) body.FechaFin = payload.FechaFin;

    const { data } = await sp.web.lists.getByTitle(LIST_REQUESTS).items.add(body);
    return data?.ID as number;
  };

  const linkRequestFields = async (requestId: number, fieldIds: number[]): Promise<void> => {
    if (!fieldIds?.length) return;
    const list = sp.web.lists.getByTitle(LIST_REQ_FIELDS);
    await Promise.all(
      fieldIds.map(idCampo => list.items.add({ IdRequerimiento: requestId, IdCampo: idCampo }))
    );
  };

  return { getRequests, getRequestById, getFieldsCatalog, createRequest, linkRequestFields };
};
