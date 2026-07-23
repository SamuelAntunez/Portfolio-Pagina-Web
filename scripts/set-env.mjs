import { writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

const serviceId = process.env['EMAILJS_SERVICE_ID'] ?? '';
const templateId = process.env['EMAILJS_TEMPLATE_ID'] ?? '';
const publicKey = process.env['EMAILJS_PUBLIC_KEY'] ?? '';

const content = `export const environment = {
  emailjs: {
    serviceId: '${serviceId}',
    templateId: '${templateId}',
    publicKey: '${publicKey}',
  },
};
`;

writeFileSync(join(root, 'src', 'environments', 'environment.ts'), content);

if (!serviceId || !templateId || !publicKey) {
  console.warn('⚠️  Missing EmailJS env vars (EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, EMAILJS_PUBLIC_KEY)');
}
