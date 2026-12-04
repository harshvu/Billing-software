// HSN/SAC code shown against invoice line items when none was saved (998312 = business
// consulting services). Mirrors backend/src/constants/invoice.js.
export const DEFAULT_HSN = '998312';

// The company is registered in Gujarat: Gujarat clients get CGST + SGST, other states get IGST.
export const HOME_STATE = 'Gujarat';

export const gstTypeForState = (state) =>
  String(state || '').trim().toLowerCase() === HOME_STATE.toLowerCase() ? 'cgst_sgst' : 'igst';
