import { expect } from '@playwright/test';
import { LoginSelector } from './LoginSelector';

export class LoginPage {
    constructor(page) {
        this.page = page;
        this.loginSelector = new LoginSelector(page);
    }
    // Preenche o usuário na página de login
    async preencherUsuario(usuario){
        await expect(this.loginSelector.campoUsuario).toBeVisible();
        await this.loginSelector.campoUsuario.fill(usuario);
    }
    
    // Preenche a senha na página de login
    async preencherSenha(senha){
        await expect(this.loginSelector.campoSenha).toBeVisible();
        await this.loginSelector.campoSenha.fill(senha);
    }

    // Clicar no botão de login
    async clicarBotaoLogin(){
        await this.loginSelector.botaoLogin.click();
    }

    // Método para realizar as ações referentes a login
    async login(usuario, senha){
        await this.preencherUsuario(usuario);
        await this.preencherSenha(senha);
        await this.clicarBotaoLogin(); 
    }

    // Método que valida o login com sucesso
    async loginComSucesso(){
        await expect(this.page).toHaveURL(/inventory.html/);
        await expect(this.page.locator('.title')).toHaveText('Products');
    }

    // Método que valida o login com bloqueio
    async loginBloqueado() {
        const mensagemErro = this.loginSelector.mensagemErroLogin;
        await expect(mensagemErro).toBeVisible();
        await expect(mensagemErro).toHaveText('Epic sadface: Sorry, this user has been locked out.');
    }

    // Método que valida o login com problemas
    async loginComProblema(){
        const tituloComProblema = this.loginSelector.textoItemComProblema;
        await expect(tituloComProblema).toBeVisible();
        await expect(tituloComProblema).toHaveText('Test.allTheThings() T-Shirt (Red)');
    }
}

