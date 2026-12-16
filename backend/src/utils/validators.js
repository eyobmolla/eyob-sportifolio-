export function isValidEmail(email) {
  return typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidOptionalUrl(url) {
  if (url === null || url === undefined || url === '') return true;
  return typeof url === 'string' && /^https?:\/\/.+/i.test(url.trim());
}

export function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function validateContactPayload(body = {}) {
  const errors = [];
  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    errors.push('Name must be between 2 and 100 characters.');
  }
  if (!isValidEmail(email) || email.length > 150) {
    errors.push('Please provide a valid email address.');
  }
  if (subject.length < 3 || subject.length > 150) {
    errors.push('Subject must be between 3 and 150 characters.');
  }
  if (message.length < 10 || message.length > 2000) {
    errors.push('Message must be between 10 and 2000 characters.');
  }

  return {
    valid: errors.length === 0,
    errors,
    sanitized: { name, email: email.toLowerCase(), subject, message },
  };
}
