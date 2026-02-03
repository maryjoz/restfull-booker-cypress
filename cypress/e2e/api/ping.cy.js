describe('Health Check API', () => {
    it('should return 201 when ping is called', () => {
        cy.request({
            method: 'GET',
            url: '/ping'
        }).then((response) => {
            expect(response.status).to.eq(201)
            expect(response.body).to.eq('Created')
        })
    })

    it('should have correct response headers for ping endpoint', () => {
        cy.request({
            method: 'GET',
            url: '/ping'
        }).then((response) => {
            expect(response.status).to.eq(201)
            expect(response.headers).to.have.property('content-type')
        })
    })
})