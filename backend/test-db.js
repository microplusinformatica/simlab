const { Client } = require('pg');

const client = new Client({
  host: '127.0.0.1',
  port: 5433,
  user: 'simlab',
  password: 'simlab123',
  database: 'simlab',
});

async function test() {
  try {
    await client.connect();
    console.log('✅ Conectado ao PostgreSQL com sucesso!');
    const result = await client.query('SELECT version();');
    console.log(result.rows[0]);
  } catch (err) {
    console.error('❌ Erro ao conectar:');
    console.error(err);
  } finally {
    await client.end();
  }
}

test();