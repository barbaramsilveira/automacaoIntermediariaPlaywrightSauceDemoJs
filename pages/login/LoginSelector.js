export class LoginSelector{
    constructor(page){
        this.page = page;
        this.campoUsuario = page.locator('#user-name');
        this.campoSenha = page.locator('#password');
        this.botaoLogin = page.locator('#login-button');
        this.mensagemErroLogin = page.locator('[data-test="error"]');
        this.textoItemComProblema = page.locator('#item_3_title_link');
    }
}