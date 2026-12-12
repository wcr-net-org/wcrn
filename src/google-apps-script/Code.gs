// Standalone Google Apps Script. Configure Script properties before deploying.
function output(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const props = PropertiesService.getScriptProperties();
    const secret = props.getProperty('WCRN_FORMS_SECRET');
    if (!secret || secret.length < 32 || body.secret !== secret) return output({status:'error'});
    const keys = {join:'JOIN_FORM_ID', stories:'STORIES_FORM_ID', gallery:'GALLERY_FORM_ID'};
    if (!Object.prototype.hasOwnProperty.call(keys, body.kind)) return output({status:'error'});
    const id = props.getProperty(keys[body.kind]);
    if (!id) return output({status:'unconfigured'});
    const form = FormApp.openById(id);
    const url = form.getPublishedUrl();
    if (!form.isAcceptingResponses() || (form.supportsAdvancedResponderPermissions() && !form.isPublished())) return output({status:'closed'});
    // Owner must explicitly approve each form for public native submissions.
    if (props.getProperty(keys[body.kind] + '_NATIVE') !== 'true' || form.collectsEmail() || form.hasLimitOneResponsePerUser() || form.isQuiz()) return output({status:'unsupported', url});
    const fields = [];
    const items = {};
    for (const raw of form.getItems()) {
      const type = String(raw.getType());
      let item;
      if (type === 'TEXT') item = raw.asTextItem();
      else if (type === 'PARAGRAPH_TEXT') item = raw.asParagraphTextItem();
      else if (type === 'MULTIPLE_CHOICE') item = raw.asMultipleChoiceItem();
      else if (type === 'LIST') item = raw.asListItem();
      else if (type === 'CHECKBOX') item = raw.asCheckboxItem();
      // Do not silently omit unsupported questions, sections, media or branching.
      else return output({status:'unsupported', url});
      if ((type === 'MULTIPLE_CHOICE' || type === 'CHECKBOX') && item.hasOtherOption()) return output({status:'unsupported', url});
      const choices = ['MULTIPLE_CHOICE','LIST','CHECKBOX'].includes(type) ? item.getChoices() : [];
      if (type === 'MULTIPLE_CHOICE' && choices.some(c => c.getPageNavigationType() != null)) return output({status:'unsupported', url});
      const field = {id:String(item.getId()), title:item.getTitle(), help:item.getHelpText() || '', type, required:item.isRequired()};
      if (choices.length) field.options = choices.map(c => c.getValue());
      fields.push(field); items[field.id] = item;
    }
    if (!fields.length || fields.length > 60) return output({status:'unsupported', url});
    const schema = {status:'ready', title:form.getTitle(), description:form.getDescription(), fields, url};
    schema.version = Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, JSON.stringify(schema)));
    if (body.action === 'schema') return output(schema);
    if (body.action !== 'submit') return output({status:'error'});
    if (body.version !== schema.version) return output({status:'changed'});
    const answers = body.answers;
    if (!answers || typeof answers !== 'object' || Array.isArray(answers) || Object.keys(answers).some(k => !Object.prototype.hasOwnProperty.call(items,k))) return output({status:'invalid'});
    const response = form.createResponse();
    for (const f of fields) {
      const v = answers[f.id];
      const blank = v === undefined || v === '' || (Array.isArray(v) && !v.length) || (typeof v === 'string' && !v.trim());
      if (blank) { if (f.required) return output({status:'invalid'}); continue; }
      if (f.type === 'CHECKBOX') {
        if (!Array.isArray(v) || v.length > f.options.length || new Set(v).size !== v.length || v.some(x => typeof x !== 'string' || !f.options.includes(x))) return output({status:'invalid'});
      } else {
        if (typeof v !== 'string' || v.length > (f.type === 'PARAGRAPH_TEXT' ? 10000 : 1000) || (f.options && !f.options.includes(v))) return output({status:'invalid'});
      }
      response.withItemResponse(items[f.id].createResponse(v));
    }
    if (!form.isAcceptingResponses()) return output({status:'closed'});
    response.submit();
    return output({status:'submitted'});
  } catch (_) {
    // Do not log answers or secrets. A failed/uncertain request must not show success.
    return output({status:'error'});
  }
}
