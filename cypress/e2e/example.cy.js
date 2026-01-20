describe('various exmaples', () => {
  beforeEach(() => {
    cy.visit('/examples')
  })
  it('multi-page testing', () => {
    cy.getDataTest('why-cypress-link').click();
    cy.location('pathname').should('include', '/');
    cy.getDataTest('overview-link').click();
    cy.location('pathname').should('include', '/overview');
    cy.getDataTest('fundamentals-link').click();
    cy.location('pathname').should('include', '/fundamentals');
    cy.getDataTest('forms-link').click();
    cy.location('pathname').should('include', '/forms');
    cy.getDataTest('examples-link').click();
    cy.location('pathname').should('include', '/examples');
  })
  it('intercepts', () => {
    cy.intercept("POST", 'http://localhost:3000/examples', {
            fixture: 'example.json'
    })
    cy.getDataTest('post-button').click();
  })


  it.only('grudges', () => {
    cy.contains(/Add Some Grudges/i).should('be.visible')
    
    cy.getDataTest('grudge-list').within(()=>{
        cy.get('li').should('have.length', 0)
    })
    cy.getDataTest('clear-button').should('not.exist')
    
    cy.getDataTest('grudge-list-title').should('contain.text', 'Add Some Grudges')
    
    
    cy.getDataTest('grudge-input').within(()=>{
        cy.get('input').type('Test Grudge 1')
    }) 
    cy.getDataTest('add-grudge-button').click()
    cy.getDataTest('grudge-list').within(()=>{
        cy.get('li').should('have.length', 1)
    })
    cy.getDataTest('grudge-list-title').should('contain.text', 'Grudges')

    cy.getDataTest('grudge-input').within(()=>{
        cy.get('input').type('Test Grudge 2')
    }) 
    cy.getDataTest('add-grudge-button').click()
    cy.getDataTest('grudge-list').within(()=>{
        cy.get('li').should('have.length', 2)
        cy.get('li').its(0).should('contain', 'Test Grudge 1')
    })
    cy.getDataTest('grudge-list').within(()=>{
        cy.get('li').its(0).within(()=>{
            cy.get('button').click()
        })
    })

    cy.getDataTest('grudge-list').within(()=>{
        cy.get('li').should('have.length', 1)
    })

    cy.getDataTest('clear-button').click()
    cy.getDataTest('grudge-list').within(()=>{
        cy.get('li').should('have.length', 0)
    })

    cy.getDataTest('add-grudge-button').click()
    // cy.contains(/Test Grudge/i).should('be.visible')
    // cy.getDataTest('clear-grudges-button').click()
    // cy.contains(/Add Some Grudges/i).should('be.visible')
  })
})