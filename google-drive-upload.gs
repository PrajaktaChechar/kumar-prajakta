// Google Apps Script: receives guest photos and saves them in YOUR Google Drive folder.
// Setup: see the steps in the chat / README. Paste this into script.google.com.

var FOLDER_ID = 'PASTE_YOUR_DRIVE_FOLDER_ID_HERE'; // the long ID at the end of your Drive folder's URL

function doPost(e) {
  try {
    var p = JSON.parse(e.postData.contents);
    if (!p.data || !p.name) throw new Error('missing data');
    if (!/^image\//.test(p.type || '')) throw new Error('not an image');
    var blob = Utilities.newBlob(Utilities.base64Decode(p.data), p.type, String(p.name).slice(0, 120));
    DriveApp.getFolderById(FOLDER_ID).createFile(blob);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput('Upload endpoint is running.');
}
