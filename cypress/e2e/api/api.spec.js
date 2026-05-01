const inventoryPage = require('../../../cypress/pages/InventoryPage');

describe('API Automation', () => {
  it('GET posts - should validate response schema and status', () => {
    cy.apiRequest({ method: 'GET', url: '/posts' }).then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body).to.be.an('array').and.have.length.greaterThan(0);
      expect(response.body[0]).to.have.all.keys('userId', 'id', 'title', 'body');
    });
  });

  it('POST create post - should create new resource successfully', () => {
    cy.apiRequest({
      method: 'POST',
      url: '/posts',
      body: {
        title: 'automation test',
        body: 'qa architect',
        userId: 1
      }
    }).then((response) => {
      expect(response.status).to.equal(201);
      expect(response.body).to.have.property('id');
      expect(response.body.title).to.equal('automation test');
    });
  });

  it('PUT update post - should update post payload successfully', () => {
    cy.apiRequest({
      method: 'PUT',
      url: '/posts/1',
      body: {
        id: 1,
        title: 'updated engineer',
        body: 'automation lead',
        userId: 1
      }
    }).then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body.title).to.equal('updated engineer');
    });
  });

  it('DELETE post - should return an empty object for delete operations', () => {
    cy.apiRequest({ method: 'DELETE', url: '/posts/1' }).then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body).to.deep.equal({});
    });
  });

  it('API + UI Validation - compare API resource response size with inventory visibility', () => {
    cy.apiRequest({ method: 'GET', url: '/posts' }).then((response) => {
      expect(response.status).to.equal(200);
      expect(response.body).to.be.an('array').and.have.length.greaterThan(0);
      const user = Cypress.env('defaultUser') || { username: 'standard_user', password: 'secret_sauce' };
      cy.login(user.username, user.password);
      inventoryPage.getProducts().should('have.length.greaterThan', 0);
    });
  });
});
