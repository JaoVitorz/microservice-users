// swagger.js (ESM) para microserviço de usuários
// Gera swagger-output.json com base nas rotas do microserviço

const swaggerAutogenMod = await import('swagger-autogen');
const swaggerAutogen = (swaggerAutogenMod && swaggerAutogenMod.default) ? swaggerAutogenMod.default : swaggerAutogenMod;

const doc = {
  info: {
    title: 'User Microservice API',
    description: 'API de usuários do PetJoyful (Microserviço)',
    version: '1.0.0',
  },
  host: 'localhost:5001', // porta do microserviço de usuários
  schemes: ['http'],
  securityDefinitions: {
    ApiKeyAuth: {
      type: 'apiKey',
      in: 'header',
      name: 'x-api-key',
      description: 'Chave de autenticação da API',
    },
    BearerAuth: {
      type: 'apiKey',
      in: 'header',
      name: 'Authorization',
      description: 'Token JWT no formato Bearer',
    },
  },
  components: {
    schemas: {
      User: {
        type: 'object',
        properties: {
          nome: { type: 'string' },
          email: { type: 'string' },
          senha: { type: 'string' },
          tipo: { type: 'string', enum: ['adotante', 'ong', 'veterinario'] },
        },
        required: ['nome', 'email', 'senha', 'tipo'],
      },
      Login: {
        type: 'object',
        properties: {
          email: { type: 'string' },
          senha: { type: 'string' },
        },
        required: ['email', 'senha'],
      },
    },
  },
};

const outputFile = './swagger-output.json';
// Ponto de entrada do microserviço (app.js dentro de user-service)
const endpointsFiles = ['./src/app.js'];

try {
  await swaggerAutogen(outputFile, endpointsFiles, doc);
  console.log('✅ swagger-output.json gerado em', outputFile);
} catch (err) {
  console.error('Erro ao gerar swagger-output.json:', err);
}
