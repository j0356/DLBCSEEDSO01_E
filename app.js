const { exec } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const express = require('express');
const _ = require('lodash');

const app = express();
const labFilesDirectory = path.join(__dirname, 'lab-files');

const feedbackEntries = [
  {
    name: 'Amina',
    course: 'DLBCSEEDSO01_E',
    message: 'The weekly practical workshop was clear and engaging.'
  },
  {
    name: 'Jonas',
    course: 'DLBCSEEDSO01_E',
    message: 'More practical container-security examples would be useful.'
  }
];

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.locals.currentYear = new Date().getFullYear();

app.get('/', (request, response) => {
  response.render('index', { pageTitle: 'Home' });
});

app.get('/feedback', (request, response) => {
  response.render('feedback', {
    pageTitle: 'Feedback',
    feedbackEntries,
    submitted: request.query.submitted === 'true'
  });
});

app.post('/feedback', (request, response) => {
  const name = String(request.body.name || '').trim();
  const course = String(request.body.course || '').trim();
  const message = String(request.body.message || '').trim();

  if (!name || !course || !message) {
    return response.status(400).render('error', {
      pageTitle: 'Invalid feedback',
      statusCode: 400,
      message: 'Name, course, and feedback are required.'
    });
  }

  feedbackEntries.push({ name, course, message });
  return response.redirect('/feedback?submitted=true');
});

app.get('/search', (request, response) => {
  const query = String(request.query.q || '');
  const normalizedQuery = query.toLowerCase();
  const results = normalizedQuery
    ? _.filter(feedbackEntries, (entry) =>
        `${entry.name} ${entry.course} ${entry.message}`
          .toLowerCase()
          .includes(normalizedQuery)
      )
    : [];

  response.render('search', {
    pageTitle: 'Search',
    query,
    results
  });
});

app.get('/lab/files', (request, response) => {
  const fileName = String(request.query.name || 'welcome.txt');

  const filePath = path.join(labFilesDirectory, fileName);

  fs.readFile(filePath, 'utf8', (error, fileContent) => {
    response.status(error ? 404 : 200).render('file-viewer', {
      pageTitle: 'Lab File Viewer',
      fileName,
      fileContent: error ? null : fileContent,
      error: error ? 'The requested lab file could not be read.' : null
    });
  });
});

app.get('/lab/diagnostics', (request, response) => {
  const host = String(request.query.host || '');

  if (!host) {
    return response.render('diagnostics', {
      pageTitle: 'Network Diagnostics',
      host,
      output: null,
      error: null
    });
  }

  exec(`ping -c 1 ${host}`, { timeout: 3000 }, (error, stdout, stderr) => {
    response.status(error ? 400 : 200).render('diagnostics', {
      pageTitle: 'Network Diagnostics',
      host,
      output: stdout || null,
      error: error ? stderr || error.message : null
    });
  });
});

app.use((request, response) => {
  response.status(404).render('error', {
    pageTitle: 'Page not found',
    statusCode: 404,
    message: 'The requested page does not exist.'
  });
});

if (require.main === module) {
  const host = process.env.HOST || '127.0.0.1';
  const port = Number(process.env.PORT) || 3000;

  app.listen(port, host, () => {
    console.log(`Campus Feedback Portal running at http://${host}:${port}`);
  });
}

module.exports = app;
