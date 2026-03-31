/// <reference types="cypress" />

import solucaoPlanos from  '../support/pages/solucoes/planos/planos'
import homePage from '../support/pages/homePage/homePage'

describe('Navegação com sucesso para a página de Soluções', () => {

    beforeEach(() => {
        homePage.visitarPagina()
    })
    it('acessando via card da home a página da Solução - Gestão de Planos de Saúde', () => {
        homePage.acessarGestaoDePlanosViaCard()
        solucaoPlanos.verificarRedirecionamentoGestaoDePlanos()
    })
    it('acessando via cabeçalho da home a página da Solução - Gestão de Planos de Saúde', () => {
        homePage.acessarGestaoDePlanosViaCabecalho()
        solucaoPlanos.verificarRedirecionamentoGestaoDePlanos()
    })
})