import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login/LoginPage';
const usuarios = require('../data/usuarios.json');

test.describe('Login', () => {
    let loginPage;
    // Hook para iniciar a página de login a cada teste
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        loginPage = new LoginPage(page);
    });

    // Testa o usuário padrão do sauce demo, utilizando os dados da massa de dados
    test('Login com sucesso', async ({ page }) => {
        const usuario = usuarios.find(u => u.username === "standard_user");
        await loginPage.login(usuario.username, usuario.password);
        await loginPage.loginComSucesso();
    });


    // Testa o usuário com bloqueio e mensagem de erro, utilizando os dados da massa de dados
    test('Login de usuário bloqueado', async ({ page }) => {
        const usuario = usuarios.find(u => u.username === "locked_out_user");
        await loginPage.login(usuario.username, usuario.password);
        await loginPage.loginBloqueado();
    });

    // Testa o usuário com problemas e bugs na página, utilizando os dados da massa de dados
    test('Login de usuário com problemas', async ({ page }) => {
        const usuario = usuarios.find(u => u.username === "problem_user");
        await loginPage.login(usuario.username, usuario.password);
        await loginPage.loginComProblema();
    });
});