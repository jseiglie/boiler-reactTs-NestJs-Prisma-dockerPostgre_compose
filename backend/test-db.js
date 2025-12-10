const { Client } = require('pg');
const client = new Client({
    connectionString: 'postgresql://myuser:mypassword@127.0.0.1:5433/mydb?schema=public',
});
client.connect()
    .then(() => {
        console.log('Connected successfully');
        return client.query('SELECT NOW()');
    })
    .then(res => {
        console.log(res.rows[0]);
        client.end();
    })
    .catch(err => {
        console.error('Connection error', err);
        client.end();
    });
