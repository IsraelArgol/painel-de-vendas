// Importa os módulos necessários do Firebase Admin SDK
const admin = require('firebase-admin');

// --- CONFIGURAÇÃO IMPORTANTE ---
// Cole o conteúdo do seu arquivo JSON de credenciais do Firebase aqui
const serviceAccount = {
  "type": "service_account",
  "project_id": "gerenciar-api-pix",
  "private_key_id": "c62cac377df183bf630d37f111edd4aaac94c62d",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDwCZ7wxFGOZhcC\nZZ0wUYXjpcoBzV9DhiOFaAiXehnjDrDkWQuu1+xuYuK+IN61j9h4JnOBM2qK/Npj\n2rC/8Ee5SFRepdFMadshYBbkIjkUZ2BiDsIyLugUqwCEsiPHVBkF4Oli2y5805t8\nXAinI/k3MCzj1igTkRXbphfh2jW0VvSOrru3X7I5lhiRiHGZMNoy0n74o9oNt/YO\nW/snEVzwVRXLOES6JUCDqe+o9f75OqgM8BHht4sJPq+V4NGnaFcpIlNQ28i+tUvZ\njYMuaVIR8G5Q9Nrmmf+LyvPaP6C7OG8vV/P42HmBn96nEJpccceXRGqjlYS32DCx\n93kWEu8/AgMBAAECggEAFFY0VaDEaiSjIWxbh3r4tYNX3JQ6VH26Z7SbOb46ED8v\n5IDY2QzpNqcBH+uoAsj3paJYWeNxzOnEVP5zyCdC5GNI5qX02B0F2EuMVPLDVEO3\nkbm1BqeRhYA2r0/A8XPwuw9ycbZJvFEtKIVh5eoJzFZNEpyJco+iFgHoPZ8Y1Vq\nqxediS0fX0TGqflqvbLwILQNhhbVKDJnFg87w+v/wQRAR50kDjyWgT8/piEhO2m+\n+BNTcWTdIlewahylTgFnliH8DR3qtfoSR1d6qiu+V1WbI8C1vBg3EWYtvJlYx+F5\nQ44Ae9Lb+DGq+S8UFHJGvs0wxin7rIUx82aBnqItXQKBgQD8MjiwdhhqT6sfGf3S\n/XU9ds7txHWpp+Aklq+kkDMK0GXzUYb8xCiz9hAl87eWR6X4lVxnLn3wZPLSvp1h\nQyb/Jx4UQva4VkxOWeNj5vB/A9BJDLLq9NsB8gP/j6OUfUtey6ZC0RmY90Zb/P9s\nZNpSdnvstPv+YzN0ixuVeuiPewKBgQDzqHPk56pWBulLdCwMLCBoE1oqZ8doqwV4\n+FDCDcMQfjgm4nh4syxZYkAApeyIQDVv60mkz8AF35KrK+j78hDQS4c/BsvIgu5E\n37CrOZ8dR/1/o7+qy5ifnBIxI0E5znpHLzDfMxJcQv7KV4k/sYqKCIL8D1iAJwFW\nwv8opHcSDQKBgBTbYmzVl3dTV2efEqrcY1HN/ZcUZFa/l33vKF+HvXDrg0L4Px2w\na11WwEcjPM+k5UkFsTqnUasL7jkXopRkpVj8tzQdxaHBIVZpgLDGbKVUf2lLL5DW\n5zXl+gasrm6dXhpc5UcpW+CWsq7w4X7paFThj6Yn4Z9MPPkqeAGIxKr5AoGAQjFl\nKq506+H8xu7MeJIUS7HWMOb4mUq8tdxftBghAf4IKygjKkciqTWzxXlOBMXMvpbg\n7tExjWbrZW0MYkWko7GhEFI8UkCfkj5itGF3BHFmQKKvkyq0T8gKeSbmtVmOhoAf\nesNZHY9lwHp/YrpMtKsTSn6wwD/YcUWQI+5qGpECgYEApzWfeN2G0aI9eYc31r3t\nwb6F0mfP6WLdlGLyzREU/0/wF4gkGZKiw+di7UlVfgTgN63OvfrFtUreS7p74dcR\n56rj8qTXQTQjsdVoZbd03BxBDSedf1a5bSmZiKYWU6azGuY8EdHcbONbbqJh/2t0\nsH7vL8KmjvYXV/kWo4Cmmm4=\n-----END PRIVATE KEY-----\n",
  "client_email": "firebase-adminsdk-fbsvc@gerenciar-api-pix.iam.gserviceaccount.com",
  "client_id": "112669358762859761542",
  "auth_uri": "https://accounts.google.com/o/oauth2/auth",
  "token_uri": "https://oauth2.googleapis.com/token",
  "auth_provider_x509_cert_url": "https://www.googleapis.com/oauth2/v1/certs",
  "client_x509_cert_url": "https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-fbsvc%40gerenciar-api-pix.iam.gserviceaccount.com",
  "universe_domain": "googleapis.com"
};
// --------------------------------

// Inicializa o app do Firebase com as credenciais
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

// Pega a referência do banco de dados Firestore
const db = admin.firestore();

// A função principal que o Netlify vai executar
exports.handler = async (event, context) => {
  // Define os headers para permitir que seu site acesse o backend (CORS)
  const headers = {
    'Access-Control-Allow-Origin': '*', // Em produção, troque '*' pelo seu domínio do Netlify
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
  };

  // Permite que o navegador "teste" a conexão antes de enviar os dados
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers
    };
  }

  // Rota para BUSCAR dados (ex: /backend?date=2025-08-21)
  if (event.httpMethod === 'GET') {
    const date = event.queryStringParameters.date;
    if (!date) {
      return { statusCode: 400, body: 'Parâmetro "date" é obrigatório.' };
    }

    try {
      const docRef = db.collection('salesData').doc(date);
      const doc = await docRef.get();

      if (!doc.exists) {
        // Se não existem dados para a data, retorna zerado
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ thauan: { totalGerado: 0, totalPago: 0 }, franco: { totalGerado: 0, totalPago: 0 } })
        };
      }
      
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify(doc.data())
      };
    } catch (error) {
      return { statusCode: 500, body: JSON.stringify({ error: 'Erro ao buscar dados.' }) };
    }
  }

  // Rota para SALVAR dados
  if (event.httpMethod === 'POST') {
    try {
      const body = JSON.parse(event.body);
      const { date, thauanData, francoData } = body;

      if (!date || !thauanData || !francoData) {
        return { statusCode: 400, body: 'Dados incompletos.' };
      }

      const docRef = db.collection('salesData').doc(date);
      await docRef.set({
        thauan: thauanData,
        franco: francoData
      }, { merge: true }); // 'merge: true' garante que não sobrescrevemos outros dados

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ message: 'Dados salvos com sucesso!' })
      };
    } catch (error) {
      return { statusCode: 500, body: JSON.stringify({ error: 'Erro ao salvar dados.' }) };
    }
  }

  return {
    statusCode: 405, // Method Not Allowed
    body: 'Método não permitido.'
  };
};
