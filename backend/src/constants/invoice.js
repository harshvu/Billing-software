// HSN/SAC code printed against invoice line items when none is entered.
// 998312 = business consulting services.
// It is used when an invoice is created or edited, when a Proforma is converted to a Tax
// Invoice, and as the value shown on the PDF for older lines that were saved without one.
const DEFAULT_HSN = '998312';

// The company is registered in Gujarat. A sale to a client in Gujarat carries CGST + SGST;
// a sale to a client in any other state carries IGST. The total tax is the same either way.
const HOME_STATE = 'Gujarat';

function gstTypeForState(state) {
  return String(state || '').trim().toLowerCase() === HOME_STATE.toLowerCase() ? 'cgst_sgst' : 'igst';
}

module.exports = { DEFAULT_HSN, HOME_STATE, gstTypeForState };
