describe('Booking API - CRUD Operations', () => {
    let bookingData
    let createdBookingId
    let authToken

    before(() => {
        cy.fixture('bookingData').then((data) => {
            bookingData = data
        })
    })

    beforeEach(() => {
        // Get auth token for operations that require authentication
        cy.getAuthToken().then((token) => {
            authToken = token
        })
    })

    afterEach(() => {
        // Clean up - delete any created booking
        if (createdBookingId) {
            cy.deleteBooking(createdBookingId, authToken)
            createdBookingId = null
        }
    })

    describe('GET /booking - Get All Booking IDs', () => {
        it('should return list of booking IDs', () => {
            cy.request({
                method: 'GET',
                url: '/booking'
            }).then((response) => {
                expect(response.status).to.eq(200)
                expect(response.body).to.be.an('array')
                if (response.body.length > 0) {
                    expect(response.body[0]).to.have.property('bookingid')
                    expect(response.body[0].bookingid).to.be.a('number')
                }
            })
        })

        it('should filter bookings by firstname', () => {
            // First create a booking to ensure we have data
            cy.createBooking(bookingData.validBooking).then((booking) => {
                createdBookingId = booking.bookingid

                cy.request({
                    method: 'GET',
                    url: `/booking?firstname=${bookingData.validBooking.firstname}`
                }).then((response) => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.be.an('array')
                })
            })
        })

        it('should filter bookings by lastname', () => {
            cy.createBooking(bookingData.validBooking).then((booking) => {
                createdBookingId = booking.bookingid

                cy.request({
                    method: 'GET',
                    url: `/booking?lastname=${bookingData.validBooking.lastname}`
                }).then((response) => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.be.an('array')
                })
            })
        })

        it('should filter bookings by checkin date', () => {
            cy.request({
                method: 'GET',
                url: `/booking?checkin=${bookingData.validBooking.bookingdates.checkin}`
            }).then((response) => {
                expect(response.status).to.eq(200)
                expect(response.body).to.be.an('array')
            })
        })

        it('should filter bookings by checkout date', () => {
            cy.request({
                method: 'GET',
                url: `/booking?checkout=${bookingData.validBooking.bookingdates.checkout}`
            }).then((response) => {
                expect(response.status).to.eq(200)
                expect(response.body).to.be.an('array')
            })
        })
    })

    describe('POST /booking - Create Booking', () => {
        it('should create a new booking with valid data', () => {
            cy.request({
                method: 'POST',
                url: '/booking',
                body: bookingData.validBooking
            }).then((response) => {
                expect(response.status).to.eq(200)
                expect(response.body).to.have.property('bookingid')
                expect(response.body).to.have.property('booking')
                expect(response.body.booking).to.deep.equal(bookingData.validBooking)

                createdBookingId = response.body.bookingid
            })
        })

        it('should create booking using custom command', () => {
            cy.createBooking(bookingData.validBooking).then((booking) => {
                expect(booking).to.have.property('bookingid')
                expect(booking).to.have.property('booking')
                expect(booking.booking.firstname).to.eq(bookingData.validBooking.firstname)

                createdBookingId = booking.bookingid
            })
        })

        it('should handle missing required fields gracefully', () => {
            cy.request({
                method: 'POST',
                url: '/booking',
                body: {},
                failOnStatusCode: false
            }).then((response) => {
                expect(response.status).to.eq(500)
            })
        })
    })

    describe('GET /booking/{id} - Get Booking by ID', () => {
        it('should retrieve a specific booking by ID', () => {
            cy.createBooking(bookingData.validBooking).then((booking) => {
                createdBookingId = booking.bookingid

                cy.request({
                    method: 'GET',
                    url: `/booking/${createdBookingId}`
                }).then((response) => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.deep.equal(bookingData.validBooking)
                })
            })
        })

        it('should return 404 for non-existent booking ID', () => {
            cy.request({
                method: 'GET',
                url: '/booking/999999',
                failOnStatusCode: false
            }).then((response) => {
                expect(response.status).to.eq(404)
            })
        })

        it('should use custom command to get booking by ID', () => {
            cy.createBooking(bookingData.validBooking).then((booking) => {
                createdBookingId = booking.bookingid

                cy.getBookingById(createdBookingId).then((bookingResponse) => {
                    expect(bookingResponse.firstname).to.eq(bookingData.validBooking.firstname)
                    expect(bookingResponse.lastname).to.eq(bookingData.validBooking.lastname)
                })
            })
        })
    })

    describe('PUT /booking/{id} - Update Booking', () => {
        it('should update an existing booking completely', () => {
            cy.createBooking(bookingData.validBooking).then((booking) => {
                createdBookingId = booking.bookingid

                cy.request({
                    method: 'PUT',
                    url: `/booking/${createdBookingId}`,
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Cookie': `token=${authToken}`
                    },
                    body: bookingData.updateBooking
                }).then((response) => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.deep.equal(bookingData.updateBooking)
                })
            })
        })

        it('should fail to update booking without authentication', () => {
            cy.createBooking(bookingData.validBooking).then((booking) => {
                createdBookingId = booking.bookingid

                cy.request({
                    method: 'PUT',
                    url: `/booking/${createdBookingId}`,
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: bookingData.updateBooking,
                    failOnStatusCode: false
                }).then((response) => {
                    expect(response.status).to.eq(403)
                })
            })
        })

        it('should use custom command to update booking', () => {
            cy.createBooking(bookingData.validBooking).then((booking) => {
                createdBookingId = booking.bookingid

                cy.updateBooking(createdBookingId, bookingData.updateBooking, authToken).then((response) => {
                    expect(response.status).to.eq(200)
                    expect(response.body).to.deep.equal(bookingData.updateBooking)
                })
            })
        })
    })

    describe('PATCH /booking/{id} - Partial Update Booking', () => {
        it('should partially update an existing booking', () => {
            cy.createBooking(bookingData.validBooking).then((booking) => {
                createdBookingId = booking.bookingid

                cy.request({
                    method: 'PATCH',
                    url: `/booking/${createdBookingId}`,
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json',
                        'Cookie': `token=${authToken}`
                    },
                    body: bookingData.partialUpdateBooking
                }).then((response) => {
                    expect(response.status).to.eq(200)
                    expect(response.body.firstname).to.eq(bookingData.partialUpdateBooking.firstname)
                    expect(response.body.totalprice).to.eq(bookingData.partialUpdateBooking.totalprice)
                    // Should retain original values for unmodified fields
                    expect(response.body.lastname).to.eq(bookingData.validBooking.lastname)
                })
            })
        })

        it('should fail to partially update booking without authentication', () => {
            cy.createBooking(bookingData.validBooking).then((booking) => {
                createdBookingId = booking.bookingid

                cy.request({
                    method: 'PATCH',
                    url: `/booking/${createdBookingId}`,
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: bookingData.partialUpdateBooking,
                    failOnStatusCode: false
                }).then((response) => {
                    expect(response.status).to.eq(403)
                })
            })
        })

        it('should use custom command for partial update', () => {
            cy.createBooking(bookingData.validBooking).then((booking) => {
                createdBookingId = booking.bookingid

                cy.partialUpdateBooking(createdBookingId, bookingData.partialUpdateBooking, authToken).then((response) => {
                    expect(response.status).to.eq(200)
                    expect(response.body.firstname).to.eq(bookingData.partialUpdateBooking.firstname)
                })
            })
        })
    })

    describe('DELETE /booking/{id} - Delete Booking', () => {
        it('should delete an existing booking', () => {
            cy.createBooking(bookingData.validBooking).then((booking) => {
                const bookingIdToDelete = booking.bookingid

                cy.request({
                    method: 'DELETE',
                    url: `/booking/${bookingIdToDelete}`,
                    headers: {
                        'Content-Type': 'application/json',
                        'Cookie': `token=${authToken}`
                    }
                }).then((response) => {
                    expect(response.status).to.eq(201)
                })

                // Verify booking is deleted
                cy.request({
                    method: 'GET',
                    url: `/booking/${bookingIdToDelete}`,
                    failOnStatusCode: false
                }).then((response) => {
                    expect(response.status).to.eq(404)
                })
            })
        })

        it('should fail to delete booking without authentication', () => {
            cy.createBooking(bookingData.validBooking).then((booking) => {
                createdBookingId = booking.bookingid

                cy.request({
                    method: 'DELETE',
                    url: `/booking/${createdBookingId}`,
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    failOnStatusCode: false
                }).then((response) => {
                    expect(response.status).to.eq(403)
                })
            })
        })

        it('should use custom command to delete booking', () => {
            cy.createBooking(bookingData.validBooking).then((booking) => {
                const bookingIdToDelete = booking.bookingid

                cy.deleteBooking(bookingIdToDelete, authToken).then((response) => {
                    expect(response.status).to.eq(201)
                })

                // Verify deletion
                cy.request({
                    method: 'GET',
                    url: `/booking/${bookingIdToDelete}`,
                    failOnStatusCode: false
                }).then((response) => {
                    expect(response.status).to.eq(404)
                })
            })
        })

        it('should return 405 when trying to delete non-existent booking', () => {
            cy.request({
                method: 'DELETE',
                url: '/booking/999999',
                headers: {
                    'Content-Type': 'application/json',
                    'Cookie': `token=${authToken}`
                },
                failOnStatusCode: false
            }).then((response) => {
                expect(response.status).to.eq(405)
            })
        })
    })

    describe('End-to-End Booking Workflow', () => {
        it('should complete full booking lifecycle', () => {
            // Create booking
            cy.createBooking(bookingData.validBooking).then((booking) => {
                createdBookingId = booking.bookingid
                expect(booking.booking).to.deep.equal(bookingData.validBooking)

                // Get booking
                cy.getBookingById(createdBookingId).then((retrievedBooking) => {
                    expect(retrievedBooking).to.deep.equal(bookingData.validBooking)

                    // Update booking
                    cy.updateBooking(createdBookingId, bookingData.updateBooking, authToken).then((response) => {
                        expect(response.status).to.eq(200)

                        // Verify update
                        cy.getBookingById(createdBookingId).then((updatedBooking) => {
                            expect(updatedBooking).to.deep.equal(bookingData.updateBooking)

                            // Partial update
                            cy.partialUpdateBooking(createdBookingId, { firstname: 'Final Update' }, authToken).then((patchResponse) => {
                                expect(patchResponse.status).to.eq(200)
                                expect(patchResponse.body.firstname).to.eq('Final Update')

                                // Delete booking
                                cy.deleteBooking(createdBookingId, authToken).then((deleteResponse) => {
                                    expect(deleteResponse.status).to.eq(201)
                                    createdBookingId = null // Prevent cleanup since we already deleted
                                })
                            })
                        })
                    })
                })
            })
        })
    })
})