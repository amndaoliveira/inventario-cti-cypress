import './commands'
Cypress.on('uncaught:exception', (error) => {
  const erroConhecidoDoMaskMoney =
    error.message.includes(
      "Cannot read properties of undefined (reading 'browser')"
    ) &&
    error.stack?.includes('jquery.maskMoney');

  if (erroConhecidoDoMaskMoney) {
    return false;
  }

  return true;
});