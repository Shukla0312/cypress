Cypress.Commands.add('apiRequest', (options) => {
  const apiBaseUrl = Cypress.env('apiBaseUrl');
  const token = Cypress.env('apiToken');
  const requestUrl = options.url && options.url.startsWith('http')
    ? options.url
    : `${apiBaseUrl}${options.url}`;

  const requestOptions = {
    failOnStatusCode: false,
    headers: {
      Accept: 'application/json',
      ...(options.headers || {})
    },
    ...options,
    url: requestUrl
  };

  if (token) {
    requestOptions.headers.Authorization = `Bearer ${token}`;
  }

  cy.task('log', {
    category: 'API',
    method: requestOptions.method || 'GET',
    url: requestUrl
  });

  return cy.request(requestOptions).then((response) => {
    return cy.task('log', {
      category: 'API_RESPONSE',
      method: requestOptions.method || 'GET',
      url: requestUrl,
      status: response.status,
      durationMs: response.duration
    }).then(() => response);
  });
});
