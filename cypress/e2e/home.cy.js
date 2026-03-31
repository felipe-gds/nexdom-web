/// <reference types="cypress" />
import homePage from '../support/pages/homePage/homePage'

describe('Verificar carregamento dos elementos principais da página inicial', { tags: '@smoke' }, function() {

    beforeEach(() => {
        homePage.visitarPagina()
    })

    it('validar cabeçalho e menu principal(desktop)', () => {
        homePage.verificarCabecalhoELogoDesktop()
        
    })

    it('validar cabeçalho e menu principal(mobile)', () => {
        homePage.verificarCabecalhoELogoMobile()
    })

    it('validar banner principal', () => {
        homePage.verificarBannerPrincipal()
    })

    it('validar seção "Já nascemos grandes"', () => {
        homePage.verificarSecaoNascemosGrandes()
     
    })

    it('validar seção "Assista nosso vídeo"', () => {
        homePage.verificarSecaoAssistaNossoVideo()
       
    })

    it('validar seção "Conheça nossas soluções"', () => {
        homePage.verificarSecaoConhecaNossasSolucoes()
   
    })

    it('validar que as soluções estão listadas com as urls corretas', () => {
        homePage.verificarQueAsSolucoesEstaoListadas()
        // TODO: Adicionar os links de Telemedicina, Auditoria, etc.
        cy.log('TODO: adicionar validação das demais soluções')
    })

    it('validar seção "Diferenciais"', () => {
        homePage.verificarSecaoDiferenciais()
    })

    it('validar seção "Nosso propósito"', () => {
        homePage.verificarSecaoProposito()
    })
})