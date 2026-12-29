/**
 * RisingRoots Africa: Google Forms feed
 *
 * Lists the Google Forms in ONE Drive folder as JSON, so the website can show
 * them automatically. Add a form to the folder and it appears on the site
 * within about 5 minutes. Turn off "Accepting responses" and it disappears.
 *
 * Only these are shared publicly: form title, description and public link.
 * No responses and no other files are ever exposed.
 *
 * Setup is in README.md, section "Forms from a Google Drive folder".
 */

// Forms whose title starts with this character are never shown (drafts, tests).
var HIDE_PREFIX = '_';
var CACHE_SECONDS = 300;

function doGet() {
  var cache = CacheService.getScriptCache();
  var hit = cache.get('forms');
  if (hit) return json_(hit);

  var folderId = PropertiesService.getScriptProperties().getProperty('FOLDER_ID');
  if (!folderId) return json_(JSON.stringify({ forms: [], error: 'FOLDER_ID is not set' }));

  var files = DriveApp.getFolderById(folderId).getFilesByType(MimeType.GOOGLE_FORMS);
  var forms = [];
  while (files.hasNext()) {
    var file = files.next();
    try {
      var form = FormApp.openById(file.getId());
      var title = form.getTitle();
      if (!form.isAcceptingResponses()) continue;
      if (title.charAt(0) === HIDE_PREFIX) continue;
      forms.push({
        title: title,
        description: form.getDescription() || '',
        url: form.getPublishedUrl(),
        updated: file.getLastUpdated().toISOString()
      });
    } catch (err) {
      // A form we cannot open is skipped, never shown.
    }
  }
  forms.sort(function (a, b) { return a.updated < b.updated ? 1 : -1; });

  var body = JSON.stringify({ forms: forms });
  cache.put('forms', body, CACHE_SECONDS);
  return json_(body);
}

function json_(body) {
  return ContentService.createTextOutput(body).setMimeType(ContentService.MimeType.JSON);
}
