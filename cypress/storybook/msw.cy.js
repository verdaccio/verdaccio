const packagesUrl = 'https://my.company.example/-/verdaccio/data/packages';

function visitStory(id) {
  cy.visit(`/iframe.html?id=${id}&viewMode=story`, {
    onBeforeLoad(win) {
      cy.spy(win.console, 'warn').as('warnings');
    },
  });
  cy.window().its('navigator.serviceWorker.controller').should('not.be.null');
}

describe('Storybook request mocking', () => {
  it('uses the matching worker to load packages from the mocked registry', () => {
    visitStory('sections-home--single-package');
    cy.get('[data-testid="package-item-list"]')
      .should('have.length', 1)
      .and('contain', 'verdaccio');
    cy.window().then(async (win) => {
      const response = await win.fetch(packagesUrl);
      assert.equal(response.status, 200);
      assert.lengthOf(await response.json(), 1);
    });
    cy.get('@warnings').should((warnings) => {
      assert.isFalse(
        warnings
          .getCalls()
          .some((call) => String(call.args[0]).includes('different version of MSW'))
      );
    });
  });

  it('replaces handlers when switching stories in the same preview', () => {
    visitStory('sections-home--single-package');
    cy.get('[data-testid="package-item-list"]').should('have.length', 1);
    cy.window().then((win) => {
      win.__STORYBOOK_PREVIEW__.channel.emit('setCurrentStory', {
        storyId: 'sections-home--empty-registry',
        viewMode: 'story',
      });
    });
    cy.get('[data-testid="home-page-container"]').should('be.visible');
    cy.get('[data-testid="package-item-list"]').should('not.exist');
    cy.window().then(async (win) => {
      assert.deepEqual(await (await win.fetch(packagesUrl)).json(), []);
    });
  });

  it('serves authentication errors and successful login through the worker', () => {
    visitStory('components-logindialog--open-login-dialog');
    cy.get('[data-testid="login-dialog-form-login-button"]').should('be.visible');
    cy.window().then(async (win) => {
      const login = (username) =>
        win.fetch('https://my.company.example/-/verdaccio/sec/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password: 'testpass' }),
        });
      const failed = await login('fail');
      assert.equal(failed.status, 401);
      assert.equal(await failed.text(), 'unauthorized');
      const success = await login('testuser');
      assert.equal(success.status, 200);
      assert.deepEqual(await success.json(), { username: 'testuser', token: 'valid token' });
    });
  });

  it('blocks an API request without a handler before it reaches the network', () => {
    let reachedNetwork = false;
    cy.intercept('**/-/verdaccio/unhandled', (request) => {
      reachedNetwork = true;
      request.reply({ statusCode: 200, body: 'unexpected network request' });
    });
    visitStory('sections-home--single-package');
    cy.get('[data-testid="package-item-list"]').should('have.length', 1);
    cy.window().then(async (win) => {
      const response = await win.fetch('/-/verdaccio/unhandled');
      assert.equal(response.status, 500);
      assert.include(await response.json(), {
        message: `Missing Storybook handler for GET ${win.location.origin}/-/verdaccio/unhandled`,
      });
      assert.isFalse(reachedNetwork);
    });
  });
});
