import { MercadoPagoConfig } from 'mercadopago';

// Crea una instancia del cliente de Mercado Pago con tu Access Token.
// El Access Token se lee desde las variables de entorno.
const client = new MercadoPagoConfig({ accessToken: process.env.MERCADOPAGO_ACCESS_TOKEN });

export default client;