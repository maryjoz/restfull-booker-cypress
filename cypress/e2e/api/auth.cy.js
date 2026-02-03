describe('Authentication API', () => {
    let authData

    beforeEach(() => {
        cy.fixture('bookingData').then((data) => {
            authData = data.authCredentials
        })
    })

    it('should successfully authenticate with valid credentials', () => {
        cy.request({
            method: 'POST',
            url: '/auth',
            body: authData.valid
        }).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('token')
            expect(response.body.token).to.be.a('string')
            expect(response.body.token).to.not.be.empty
        })
    })

    it('should fail authentication with invalid credentials', () => {
        cy.request({
            method: 'POST',
            url: '/auth',
            body: authData.invalid,
            failOnStatusCode: false
        }).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('reason')
            expect(response.body.reason).to.eq('Bad credentials')
        })
    })

    it('should fail authentication with missing username', () => {
        cy.request({
            method: 'POST',
            url: '/auth',
            body: {
                password: authData.valid.password
            },
            failOnStatusCode: false
        }).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('reason')
            expect(response.body.reason).to.eq('Bad credentials')
        })
    })

    it('should fail authentication with missing password', () => {
        cy.request({
            method: 'POST',
            url: '/auth',
            body: {
                username: authData.valid.username
            },
            failOnStatusCode: false
        }).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('reason')
            expect(response.body.reason).to.eq('Bad credentials')
        })
    })

    it('should fail authentication with empty credentials', () => {
        cy.request({
            method: 'POST',
            url: '/auth',
            body: {},
            failOnStatusCode: false
        }).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('reason')
            expect(response.body.reason).to.eq('Bad credentials')
        })
    })

    it('should use custom command for authentication', () => {
        cy.getAuthToken().then((token) => {
            expect(token).to.be.a('string')
            expect(token).to.not.be.empty
        })
    })
})