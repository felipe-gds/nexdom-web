
class FormularioContato {
    visitarPagina() {
        cy.visit('https://nexdom.tec.br/contato/')
    }

    preencherFormularioCompleto(nome, email, empresa) {
        cy.get('input[placeholder="Nome*"]').type(nome)
        cy.get('input[placeholder="E-mail*"]').type(email)
        cy.get('input[placeholder="Empresa*"]').type(empresa)
        cy.get('input[placeholder="Cargo"]').type('Gerente de Contas')
        cy.get('input[placeholder="Telefone"]').type('11999999999')
        cy.get('textarea[placeholder="Assunto"]').type('Isso é um teste')

        cy.get('.elementor-acceptance-field').check({ force: true });
    }

    preencherFormularioBasico(nome, email, empresa) {
        cy.get('input[placeholder="Nome*"]').type(nome)
        cy.get('input[placeholder="E-mail*"]').type(email)
        cy.get('input[placeholder="Empresa*"]').type(empresa)
    }

    enviarFormulario() {
        cy.contains('button', 'Enviar').click()
    }

    validarSucessoEnvio() {
        cy.get('.elementor-message-success').should('be.visible')
            .and('contain.text', 'As suas respostas foram recebidas com sucesso!')

    }

    validarErroEmail() {
        cy.get('[placeholder="E-mail*"]')
            .invoke('prop', 'validationMessage')
            .should('contain', 'Inclua um "@" no endereço de e-mail');
    }
}

export default new FormularioContato