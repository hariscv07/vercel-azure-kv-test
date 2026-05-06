import { DefaultAzureCredential } from "@azure/identity";
import { SecretClient } from "@azure/keyvault-secrets";

export async function GET() {
  try {
    const credential = new DefaultAzureCredential();

    const client = new SecretClient(
      process.env.AZURE_KEY_VAULT_URL,
      credential
    );

    const secret = await client.getSecret("environment-name");

    return new Response(
      JSON.stringify({ value: secret.value }),
      { status: 200 }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500 }
    );
  }
}