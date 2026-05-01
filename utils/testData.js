const { faker } = require('@faker-js/faker');

class TestData {
  createCheckoutInfo() {
    return {
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      postalCode: faker.location.zipCode()
    };
  }

  createInvalidLoginPayload() {
    return {
      username: `user_${faker.string.alphanumeric(6)}`,
      password: faker.internet.password()
    };
  }
}

module.exports = new TestData();
