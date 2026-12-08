import { AtlanticClient } from '@getatlantic/sdk';

(async () => {
  const client = new AtlanticClient({ apiKey: 'YOUR_API_KEY' });
  await client.organizations.listOrganizations();
})();
