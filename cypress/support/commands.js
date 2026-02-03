// Custom commands for Restful Booker API testing

/**
 * Command to authenticate and get token
 */
Cypress.Commands.add('getAuthToken', () => {
    cy.request({
        method: 'POST',
        url: '/auth',
        body: {
            username: Cypress.env('username'),
            password: Cypress.env('password')
        }
    }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('token')
        return response.body.token
    })
})

/**
 * Command to create a new booking
 */
Cypress.Commands.add('createBooking', (bookingData = null) => {
    const defaultBookingData = {
        firstname: 'John',
        lastname: 'Doe',
        totalprice: 111,
        depositpaid: true,
        bookingdates: {
            checkin: '2024-01-01',
            checkout: '2024-01-02'
        },
        additionalneeds: 'Breakfast'
    }

    const booking = bookingData || defaultBookingData

    cy.request({
        method: 'POST',
        url: '/booking',
        body: booking
    }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('bookingid')
        expect(response.body).to.have.property('booking')
        return response.body
    })
})

/**
 * Command to delete a booking
 */
Cypress.Commands.add('deleteBooking', (bookingId, token = null) => {
    if (token) {
        cy.request({
            method: 'DELETE',
            url: `/booking/${bookingId}`,
            headers: {
                'Content-Type': 'application/json',
                'Cookie': `token=${token}`
            }
        })
    } else {
        cy.getAuthToken().then((authToken) => {
            cy.request({
                method: 'DELETE',
                url: `/booking/${bookingId}`,
                headers: {
                    'Content-Type': 'application/json',
                    'Cookie': `token=${authToken}`
                }
            })
        })
    }
})

/**
 * Command to get all booking IDs
 */
Cypress.Commands.add('getAllBookingIds', () => {
    cy.request({
        method: 'GET',
        url: '/booking'
    }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.be.an('array')
        return response.body
    })
})

/**
 * Command to get booking by ID
 */
Cypress.Commands.add('getBookingById', (bookingId) => {
    cy.request({
        method: 'GET',
        url: `/booking/${bookingId}`
    }).then((response) => {
        expect(response.status).to.eq(200)
        return response.body
    })
})

/**
 * Command to update booking
 */
Cypress.Commands.add('updateBooking', (bookingId, updatedData, token = null) => {
    if (token) {
        cy.request({
            method: 'PUT',
            url: `/booking/${bookingId}`,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': `token=${token}`
            },
            body: updatedData
        })
    } else {
        cy.getAuthToken().then((authToken) => {
            cy.request({
                method: 'PUT',
                url: `/booking/${bookingId}`,
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Cookie': `token=${authToken}`
                },
                body: updatedData
            })
        })
    }
})

/**
 * Command to partially update booking
 */
Cypress.Commands.add('partialUpdateBooking', (bookingId, partialData, token = null) => {
    if (token) {
        cy.request({
            method: 'PATCH',
            url: `/booking/${bookingId}`,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Cookie': `token=${token}`
            },
            body: partialData
        })
    } else {
        cy.getAuthToken().then((authToken) => {
            cy.request({
                method: 'PATCH',
                url: `/booking/${bookingId}`,
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'Cookie': `token=${authToken}`
                },
                body: partialData
            })
        })
    }
})