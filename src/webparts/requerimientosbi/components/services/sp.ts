// import { spfi, SPFI } from '@pnp/sp';
// import { SPFx } from '@pnp/sp/presets/all';
// import '@pnp/sp/webs';
// import '@pnp/sp/lists';
// import '@pnp/sp/items';

// let _sp: SPFI | null = null;
// export const getSP = (context: any): SPFI => {
//   if (!_sp) _sp = spfi().using(SPFx(context));
//   return _sp!;
// };

// // Nombres de listas (ajusta si cambia)
// export const LIST_REQUESTS   = 'RequerimientosBI';
// export const LIST_FIELDS     = 'CamposColumnasBI';
// export const LIST_REQ_FIELDS = 'Requerimientos_Campos';


import { spfi, SPFI } from '@pnp/sp';
import { SPFx } from '@pnp/sp/presets/all';
import '@pnp/sp/webs';
import '@pnp/sp/lists';
import '@pnp/sp/items';
import { WebPartContext } from '@microsoft/sp-webpart-base';

let _sp: SPFI | null = null;

const SITE_URL = 'https://pacificobp.sharepoint.com/sites/RequerimientosBITest'; // 👈 temporal

export const getSP = (context: WebPartContext): SPFI => {
  if (!_sp) {
    // Fijamos el web base explícitamente
    _sp = spfi(SITE_URL).using(SPFx(context));
  }
  return _sp!;
};

export const LIST_REQUESTS   = 'RequerimientosBI';
export const LIST_FIELDS     = 'CamposColumnasBI';
export const LIST_REQ_FIELDS = 'Requerimientos_Campos';
