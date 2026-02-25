describe('template site de certificação', () => {
  it('Deve visitar e acessar o botão saiba mais', () => {
    cy.visit('https://qualidade.apprbs.com.br/certificacao')
    cy.get('#i7r4lj').click()
    // Nada acontece, botão de saiba mais não configurado
  })
  it('Deve fazer login no site', () => {
    cy.visit('https://qualidade.apprbs.com.br/certificacao')
    cy.get('[name="pessoa.nome"]').type('joao')
    cy.get('[name="pessoa.telefonePrincipal"]').type('1140028922')
    cy.get('[name="pessoa.emailPrincipal"]').type('testador23@gmail.com')
    // Bug na aplicação, ActionsForm is not defined
  });
  it.only('Deve clicar no botão "Quero me certificar" com sucesso ', () => {
    cy.visit('https://qualidade.apprbs.com.br/certificacao')

    cy.get('#i0a24z').click()
    .parent('a')
    .should('have.attr', 'href')
    .and('include', 'rubeus.com.br')
    // Botão configurado e funcionando corretamente, abre o site da rubeus.com.br
  });
})