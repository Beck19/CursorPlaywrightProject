module.exports = {
  standardUser: process.env.STANDARD_USER || 'standard_user',
  lockedOutUser: process.env.LOCKED_OUT_USER || 'locked_out_user',
  errorUser: process.env.ERROR_USER || 'error_user',
  password: process.env.PASSWORD || 'secret_sauce',
  invalidPassword: 'wrong_password',
  unknownUser: 'unknown_user',
  products: {
    backpack: {
      id: 'sauce-labs-backpack',
      name: 'Sauce Labs Backpack',
      itemId: '4',
      price: '$29.99',
    },
    bikeLight: {
      id: 'sauce-labs-bike-light',
      name: 'Sauce Labs Bike Light',
      itemId: '0',
      price: '$9.99',
    },
    boltTShirt: {
      id: 'sauce-labs-bolt-t-shirt',
      name: 'Sauce Labs Bolt T-Shirt',
      itemId: '1',
      price: '$15.99',
    },
  },
  sortOptions: {
    nameAsc: 'az',
    nameDesc: 'za',
    priceLowHigh: 'lohi',
    priceHighLow: 'hilo',
  },
  checkout: {
    firstName: process.env.CHECKOUT_FIRST_NAME || 'John',
    lastName: process.env.CHECKOUT_LAST_NAME || 'Doe',
    postalCode: process.env.CHECKOUT_POSTAL_CODE || '12345',
  },
  invalidCheckout: {
    whitespaceOnly: {
      firstName: '   ',
      lastName: '   ',
      postalCode: '   ',
    },
    firstNameOnly: {
      firstName: 'John',
      lastName: '',
      postalCode: '',
    },
    missingPostalCode: {
      firstName: 'John',
      lastName: 'Doe',
      postalCode: '',
    },
  },
  routes: {
    inventory: '/inventory.html',
    cart: '/cart.html',
    checkoutStepOne: '/checkout-step-one.html',
    checkoutStepTwo: '/checkout-step-two.html',
  },
  errors: {
    usernameRequired: 'Epic sadface: Username is required',
    passwordRequired: 'Epic sadface: Password is required',
    lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
    invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
    requiredFirstName: 'Error: First Name is required',
    requiredLastName: 'Error: Last Name is required',
    requiredPostalCode: 'Error: Postal Code is required',
  },
};
