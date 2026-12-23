// Sends the request without leaving the page. If this script does not run, the form posts normally.
const form = document.getElementById('form');
const status = document.getElementById('status');
const button = form.querySelector('button');

form.addEventListener('submit', async event => {
  event.preventDefault();
  if (form._honey.value) return;
  button.disabled = true;
  button.textContent = 'Sending…';
  status.className = '';
  status.textContent = 'This can take up to a minute. Please keep the page open.';
  try {
    const response = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
      method: 'POST',
      headers: {'Content-Type': 'application/json', Accept: 'application/json'},
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
      signal: AbortSignal.timeout(45000)   // FormSubmit often delivers the email without answering
    });
    const result = await response.json();
    if (!response.ok || String(result.success) !== 'true') throw new Error(result.message);
    status.className = 'good';
    status.textContent = 'Request sent. Watch your email for the answer, and check your spam folder too.';
    form.reset();
  } catch (error) {
    console.error('Request not sent:', error);
    status.className = 'bad';
    status.textContent = error.name === 'TimeoutError'
      ? 'Your request has probably arrived, but the form service did not confirm it. If you get no answer within three days, please send it again.'
      : 'Your request was not sent. Check your connection and try again in a few minutes.';
  }
  button.disabled = false;
  button.textContent = 'Send request';
});
