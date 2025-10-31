describe('Проверка авторизации', function () {

   it('Верный логин и верный пароль', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт

        cy.get('#forgotEmailButton'). should('have.css', 'color', 'rgb(0, 85, 152)'); //проверяю цвет кнопки восс. пароль
        cy.get('#mail').type('german@dolnikov.ru'); // ввели верный логин
        cy.get('#pass').type('qa_one_love1'); // ввели верный пароль
        cy.get('#loginButton').click(); // нажал войти 

        cy.wait(500);

        cy.get('#messageHeader').contains('Авторизация прошла успешно'); // проверячто после авт. вижу текст
        cy.get('#messageHeader').should('be.visible'); // текст виден вользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // проверил что виден крестик
    })

    it('Верный логин и неверный пароль', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт

        cy.get('#forgotEmailButton'). should('have.css', 'color', 'rgb(0, 85, 152)'); //проверяю цвет кнопки восс. пароль
        cy.get('#mail').type('german@dolnikov.ru'); // ввели верный логин
        cy.get('#pass').type('qa_one_love7'); // ввели неверный пароль
        cy.get('#loginButton').click(); // нажал войти 
        
        cy.get('#messageHeader').contains('Такого логина или пароля нет'); // проверячто после авт. вижу текст
        cy.get('#messageHeader').should('be.visible'); // текст виден вользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // проверил что виден крестик
    })

    it('Логин без @ и верный пароль', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт

        cy.get('#forgotEmailButton'). should('have.css', 'color', 'rgb(0, 85, 152)'); //проверяю цвет кнопки восс. пароль
        cy.get('#mail').type('germandolnikov.ru'); // логин без @
        cy.get('#pass').type('qa_one_love1'); // ввели верный пароль
        cy.get('#loginButton').click(); // нажал войти 
        
        cy.get('#messageHeader').contains('Нужно исправить проблему валидации'); // проверячто после авт. вижу текст
        cy.get('#messageHeader').should('be.visible'); // текст виден вользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // проверил что виден крестик
    })

    it('Проверка кнопки "Забыли пароль"', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт

        cy.get('#forgotEmailButton').should('have.css', 'color', 'rgb(0, 85, 152)'); //проверяю цвет кнопки восс. пароль
        cy.get('#forgotEmailButton').click(); // нажал забыли пароль 
        
        cy.get('#forgotForm > .header').contains('Восстановите пароль'); // проверя что после нажатия забыли пароль есть текст
       cy.get('#forgotForm > .header').should('be.visible'); // текст виден вользователю

        cy.get('#mailForgot').type('german@dolnikov.ru'); // ввел почту для восстановления
        cy.get('#mailForgot').should('be.visible'); // текст почты виден вользователю

        cy.get('#restoreEmailButton').contains('Отправить код'); // // проверячто что вижу текст
        cy.get('#restoreEmailButton').should('be.visible'); // текст виден вользователю
        cy.get('#restoreEmailButton').click(); // нажал отправить код
        
        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail'); //проверяю текс
        cy.get('#messageHeader').should('be.visible'); // текст виден вользователю

        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // проверил что виден крестик
    })
    it('Логин приведен к строчным буква и верный пароль', function () {
        cy.visit('https://login.qa.studio/'); // зашли на сайт

        cy.get('#forgotEmailButton'). should('have.css', 'color', 'rgb(0, 85, 152)'); //проверяю цвет кнопки восс. пароль
        cy.get('#mail').type('GerMan@Dolnikov.ru'); // логин с большими буквами
        cy.get('#pass').type('qa_one_love1'); // ввели верный пароль
        cy.get('#loginButton').click(); // нажал войти 
        
        cy.get('#messageHeader').contains('Нужно исправить проблему валидации'); // проверячто после авт. вижу текст
        cy.get('#messageHeader').should('be.visible'); // текст виден вользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // проверил что виден крестик
    })
})
