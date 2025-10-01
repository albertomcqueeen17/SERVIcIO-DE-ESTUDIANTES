
const fs = require('fs');
const crypto = require('crypto');

// Crear carpeta de certificados si no existe
if (!fs.existsSync('./certs')) {
  fs.mkdirSync('./certs');
}

// Generar clave privada y certificado autofirmado
const { execSync } = require('child_process');

try {
  console.log('🔐 Generando certificados SSL para desarrollo...');
  
  // Generar clave privada
  execSync('openssl genrsa -out certs/private-key.pem 2048');
  
  // Generar certificado autofirmado
  execSync('openssl req -new -x509 -key certs/private-key.pem -out certs/certificate.pem -days 365 -subj "/C=US/ST=State/L=City/O=Organization/CN=localhost"');
  
  console.log('✅ Certificados generados en la carpeta "certs/"');
} catch (error) {
  console.log('❌ Error generando certificados. Creando alternativa...');
  
  // Método alternativo con Node.js puro (menos seguro, solo para desarrollo)
  const { generateKeyPairSync } = require('crypto');
  
  const { privateKey, publicKey } = generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: {
      type: 'spki',
      format: 'pem'
    },
    privateKeyEncoding: {
      type: 'pkcs8',
      format: 'pem'
    }
  });
  
  fs.writeFileSync('certs/private-key.pem', privateKey);
  fs.writeFileSync('certs/certificate.pem', publicKey);
  
  console.log('⚠️  Certificados básicos generados (solo para desarrollo)');
}