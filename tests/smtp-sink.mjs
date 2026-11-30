// Servidor SMTP local para las pruebas: guarda cada correo recibido en tests/.mailbox/<n>.eml
import { SMTPServer } from 'smtp-server';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '.mailbox');
mkdirSync(dir, { recursive: true });
let n = 0;
const server = new SMTPServer({
  authOptional: true,
  disabledCommands: ['STARTTLS'],
  onData(stream, _session, cb) {
    const chunks = [];
    stream.on('data', (c) => chunks.push(c));
    stream.on('end', () => {
      writeFileSync(join(dir, `${Date.now()}-${++n}.eml`), Buffer.concat(chunks));
      cb();
    });
  },
});
const port = Number(process.env.SMTP_SINK_PORT || 2525);
server.listen(port, '127.0.0.1', () => console.log(`SMTP sink en 127.0.0.1:${port}`));
