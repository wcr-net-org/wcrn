import { test } from 'node:test';
import assert from 'node:assert/strict';
import { publicUrl, researchPresentation, formEmbedUrl, socialUrl } from '../src/lib/public-links.ts';

test('research summary and paper URL remain distinct', () => {
  const url = 'https://docs.google.com/document/d/sample/edit';
  assert.deepEqual(researchPresentation('A short abstract.', url), { summary: 'A short abstract.', paperUrl: url });
  assert.deepEqual(researchPresentation(url), { summary: '', paperUrl: url });
  assert.deepEqual(researchPresentation('No link yet', 'javascript:alert(1)'), { summary: 'No link yet', paperUrl: undefined });
});
test('Google form URLs are normalized; closed and editor links are not embedded', () => {
  assert.deepEqual(formEmbedUrl('https://docs.google.com/forms/d/e/sample/viewform'), { status: 'ready', url: 'https://docs.google.com/forms/d/e/sample/viewform?embedded=true' });
  assert.equal(formEmbedUrl('https://docs.google.com/forms/d/e/sample/closedform').status, 'closed');
  assert.equal(formEmbedUrl('https://docs.google.com/forms/d/sample/edit').status, 'unsupported');
  assert.equal(formEmbedUrl('https://forms.gle/sample').status, 'unsupported');
  assert.equal(formEmbedUrl().status, 'missing');
});
test('Microsoft respondent URL is normalized', () => {
  assert.deepEqual(formEmbedUrl('https://forms.office.com/Pages/ResponsePage.aspx?id=abc'), { status: 'ready', url: 'https://forms.office.com/Pages/ResponsePage.aspx?id=abc&embed=true' });
});
test('unsafe and spoofed URLs are rejected', () => {
  assert.equal(publicUrl('javascript:alert(1)'), undefined);
  assert.equal(publicUrl('https://name:password@example.com'), undefined);
  assert.equal(formEmbedUrl('https://docs.google.com.evil.example/forms/d/e/sample/viewform').status, 'unsupported');
  assert.equal(socialUrl('https://instagram.com/{{INSTAGRAM_HANDLE}}', 'instagram'), undefined);
  assert.equal(socialUrl('https://www.instagram.com/wcrn.official/', 'instagram'), 'https://www.instagram.com/wcrn.official/');
  assert.equal(socialUrl('https://example.com/profile', 'linkedin'), undefined);
});
