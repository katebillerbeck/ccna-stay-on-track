That's Marketo's classic consent-checkbox positioning bug. The opt-in row is a checkbox + a long label, and Marketo writes inline styles onto that row that your current overrides don't fully neutralize — typically either position: absolute with a left offset, a big margin-left (Marketo's left-label alignment), or a fixed wide width. Any of those lets the label escape the card to the right, which is exactly what the screenshot shows. (That stray empty box under the dropdown is the same row's wrapper rendering oddly.)

The fix
Add a defensive override for the checkbox row that forces it back into normal flow and keeps it inside the card. This goes in section 3 (MARKETO FORM OVERRIDES), right after your existing .mktoCheckboxList rules:


/* Consent row: stop Marketo's inline positioning/width from pushing the
   opt-in text outside the card. Forces it back into normal flow. */
.mktoForm .mktoFormRow,
.mktoForm .mktoFieldWrap,
.mktoForm .mktoCheckboxList,
.mktoForm .mktoCheckboxList label {
  position: static !important;
  float: none !important;
  left: auto !important;
  top: auto !important;
  margin-left: 0 !important;
  max-width: 100% !important;
}
.mktoForm .mktoCheckboxList label { width: auto !important; }   /* wrap beside the box, inside the card */


# Copy edits

