// Creates everything the Class Stack page needs: a Google Form for submissions, a private sheet
// where execs approve them, and a "Public" tab the site reads.
//
// 1. Signed in as the chapter's Google account, open script.google.com, start a new project and paste this in.
// 2. Run setUp once and allow the permissions it asks for. The links are printed in the log.
// 3. In the new sheet: File > Share > Publish to web, choose the "Public" tab (NOT "Entire document",
//    which would publish names and emails), format CSV. Copy that link.
// 4. On GitHub, under Settings > Secrets and variables > Actions > Variables, set CLASS_FORM_URL to the form
//    link and CLASS_RESOURCES_CSV_URL to the CSV link. The next build picks them up.

function setUp() {
  const form = FormApp.create('Class Stack: share a resource')
    .setDescription('Share something that helped you in a UofA class. An exec checks every submission before it appears on the ColorStack UofA site.')
    .setCollectEmail(false);
  // The question order sets the columns the Public tab reads below: keep it.
  form.addTextItem().setTitle('Course').setHelpText('For example CMPUT 201').setRequired(true);
  form.addTextItem().setTitle('Title').setRequired(true);
  form.addListItem().setTitle('Type').setChoiceValues(['Notes', 'Practice problems', 'Video', 'Website', 'Study guide', 'Other']).setRequired(true);
  form.addTextItem().setTitle('Link').setHelpText('Must start with https:// and open for anyone who has it').setRequired(true)
    .setValidation(FormApp.createTextValidation().requireTextMatchesPattern('https://\\S+').setHelpText('Paste a link that starts with https://').build());
  form.addParagraphTextItem().setTitle('Description').setHelpText('One or two sentences on what it is and how it helped');
  form.addCheckboxItem().setTitle('Before you share').setChoiceValues(['This is not an exam, an assignment solution or copyrighted material I have no right to share.']).setRequired(true);
  form.addTextItem().setTitle('Your name').setHelpText('Only the exec team sees this').setRequired(true);
  form.addTextItem().setTitle('Your email').setHelpText('Only the exec team sees this').setRequired(true)
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().build());

  const book = SpreadsheetApp.create('Class Stack submissions (private)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, book.getId());
  SpreadsheetApp.flush();
  const ss = SpreadsheetApp.openById(book.getId());
  const responses = ss.getSheets().find(s => s.getFormUrl());
  responses.setName('Submissions');
  // A Timestamp, B Course, C Title, D Type, E Link, F Description, G rules, H name, I email, J Approved
  responses.getRange('J1').setValue('Approved').setFontWeight('bold');

  const pub = ss.getSheets().find(s => !s.getFormUrl()).setName('Public');
  pub.getRange('A1:F1').setValues([['Course', 'Title', 'Type', 'Link', 'Description', 'Approved']]).setFontWeight('bold');
  pub.getRange('A2').setFormula('=IFERROR(FILTER({Submissions!B:F, Submissions!J:J}, Submissions!J:J=TRUE), "")');

  ScriptApp.newTrigger('addCheckbox').forSpreadsheet(ss).onFormSubmit().create();
  Logger.log('Form link for CLASS_FORM_URL: ' + form.getPublishedUrl());
  Logger.log('Sheet to approve submissions in: ' + ss.getUrl());
}

// Gives each new submission an empty Approved box.
function addCheckbox(e) {
  e.range.getSheet().getRange(e.range.getRow(), 10).insertCheckboxes();
}
