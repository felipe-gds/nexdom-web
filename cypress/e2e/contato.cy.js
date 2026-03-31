/// <reference types="cypress" />
import formularioContato from '../support/pages/contato/contato'

describe('Formulário de contato NEXDOM', () => {

    beforeEach(() => {
        formularioContato.visitarPagina()
    })

    it('submissão do formulário de contato com dados válidos', () => {
        formularioContato.preencherFormularioCompleto('João teste', 'teste@exemplo.com', 'Medclin')

        formularioContato.enviarFormulario()

       formularioContato.validarSucessoEnvio()
    })

    it('tentativa de envio com e-mail em formato inválido', () => {
        formularioContato.preencherFormularioBasico('João teste', 'testeexemplo.com', 'Medclin')

        formularioContato.enviarFormulario()

        formularioContato.validarErroEmail()
    })

    it('submissão do formulário apenas preenchendo campos obrigatórios', () => {
        formularioContato.preencherFormularioBasico('João teste', 'teste@exemplo.com', 'Medclin')

        formularioContato.enviarFormulario()

        formularioContato.validarSucessoEnvio()
    })
})