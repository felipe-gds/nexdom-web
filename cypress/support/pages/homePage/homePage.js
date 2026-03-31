import { elements as el } from "./elements"

class HomePage {

    visitarPagina() {
        cy.visit('https://nexdom.tec.br/')
    }

    verificarCabecalhoELogoDesktop() {
        cy.get(el.cabecalhoDesktop).should('be.visible')
        cy.get(el.logoDesktop).should('be.visible') 
    }

    verificarCabecalhoELogoMobile() {
        cy.viewport('iphone-xr')
        cy.get(el.cabecalhoMobile).should('be.visible')
        cy.get(el.logoMobile).should('be.visible')
    }

    verificarBannerPrincipal() {
        cy.get(el.banner).should('be.visible')
        .and('contain.text', 'Promovemos inovação')
    }

    verificarSecaoNascemosGrandes() {
        cy.get(el.nascemosgrande).should('be.visible')
        .and('contain.text', 'Já nascemos grandes')
    }

    verificarSecaoAssistaNossoVideo() {
        cy.get(el.nossoVideo).should('be.visible')
        .and('contain.text', 'Assista nosso vídeo')
    }

    verificarSecaoConhecaNossasSolucoes() {
        cy.get(el.nossasSolucoes).should('be.visible')
        .and('contain.text', 'Conheça')
        .and('contain.text', 'nossas soluções')
    }

    verificarSecaoDiferenciais() {
        cy.get(el.diferenciais).should('be.visible')
        .and('contain.text', 'Ser referência em tecnologia para a gestão da saúde.')
    }

    verificarQueAsSolucoesEstaoListadas() {
        cy.get(el.urlGestaoDePlanos).should('be.visible')
        .and('have.attr', 'href', 'https://nexdom.tec.br/gestao-de-planos-de-saude/')
    }

    verificarSecaoProposito() {
        cy.get(el.proposito).should('be.visible')
        .and('contain.text', 'Levamos você')
        .and('contain.text', 'ao próximo nível')
    }

    acessarGestaoDePlanosViaCard() {
        cy.get(el.urlGestaoDePlanos).should('be.visible').click()
    }

    acessarGestaoDePlanosViaCabecalho() {
        cy.contains(el.menuSolucao, 'Soluções') 
        .closest(el.menuSolucao)                   
        .find('button')                               
        .first()                                     
        .click({ force: true });

      cy.get(el.linkSolucaoGestao)
          .first()
          .click({force: true});
    }
}

export default new HomePage()