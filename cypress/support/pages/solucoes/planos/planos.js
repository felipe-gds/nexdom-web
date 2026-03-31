import { elements as el } from "../../solucoes/planos/elements"

class SolucaoPlanos {
    verificarRedirecionamentoGestaoDePlanos() {
        cy.url().should('include', '/gestao-de-planos-de-saude')

        cy.get(el.tituloGestao).should('be.visible')
            .and('contain.text', 'Gestão de Plano')
            .and('contain.text', 'de Saúde')
    }
}

export default new SolucaoPlanos()