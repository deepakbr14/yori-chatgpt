const decoder = new TextDecoder();
const encoder = new TextEncoder();
function readJson(files, path) {
  if (!files[path]) throw new Error('The selected export is missing ' + path);
  return JSON.parse(decoder.decode(files[path]));
}
function preparePlugin(template, exported) {
  const manifestPath = '.codex-plugin/plugin.json';
  const appPath = '.app.json';
  const files = fflate.unzipSync(template);
  const donor = fflate.unzipSync(exported, {filter(entry) {
    if (![manifestPath, appPath].includes(entry.name)) return false;
    if (entry.originalSize > 131072) throw new Error('Unexpectedly large connection metadata.');
    return true;
  }});
  const metadata = readJson(donor, manifestPath);
  if (!/yori/i.test(metadata.interface?.displayName || metadata.name || ''))
    throw new Error('Choose the export of your Yori connection.');
  const apps = readJson(donor, appPath).apps;
  const entries = Object.entries(apps || {});
  if (entries.length !== 1 || !/^asdk_app_[a-zA-Z0-9_-]+$/.test(entries[0][1]?.id || ''))
    throw new Error('The export must contain one registered Yori app.');
  const [alias, app] = entries[0];
  const original = Object.values(readJson(files, appPath).apps)[0].id;
  if (app.id === original)
    throw new Error('This is the original app reference. Choose the export of the Yori connection created on this account.');
  files[appPath] = encoder.encode(JSON.stringify({apps:{[alias]:{id:app.id}}}, null, 2));
  const manifest = readJson(files, manifestPath);
  manifest.name = 'yori-cortex';
  manifest.interface.displayName = 'Yori Cortex';
  files[manifestPath] = encoder.encode(JSON.stringify(manifest, null, 2));
  return fflate.zipSync(files);
}
const source = document.querySelector('#source');
const save = document.querySelector('#save');
const statusLine = document.querySelector('#status');
let currentUrl;
function resetDownload() {
  if (currentUrl) URL.revokeObjectURL(currentUrl);
  currentUrl = null;
  save.removeAttribute('href');
  save.style.display = 'none';
  save.hidden = true;
  statusLine.textContent = '';
}
source.onchange = resetDownload;
document.querySelector('#build').onclick = async function () {
  resetDownload();
  this.disabled = source.disabled = true;
  try {
    const file = source.files[0];
    if (!file || file.size > 32 * 1024 * 1024) throw new Error('Select a connection ZIP up to 32 MB.');
    const bytes = Uint8Array.from(atob(document.querySelector('#template').textContent.trim()), c => c.charCodeAt(0));
    const archive = preparePlugin(bytes, new Uint8Array(await file.arrayBuffer()));
    currentUrl = URL.createObjectURL(new Blob([archive], {type:'application/zip'}));
    save.href = currentUrl;
    save.style.display = 'block';
    save.hidden = false;
    statusLine.textContent = 'Ready. Download the ZIP, then open ChatGPT → Plugins → Add → Upload plugin archive.';
  } catch (error) {
    statusLine.textContent = 'Could not prepare plugin. ' + (error.message || 'Check the selected ZIP.');
  } finally {
    this.disabled = source.disabled = false;
  }
};
