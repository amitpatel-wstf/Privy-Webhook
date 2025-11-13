import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Types for Privy webhook events
interface PrivyUser {
  id: string;
  created_at: number;
  linked_accounts: any[];
  mfa_methods: any[];
  has_accepted_terms: boolean;
  is_guest: boolean;
}

type WebhookEventType =
  | 'user.created'
  | 'user.authenticated'
  | 'user.linked_account'
  | 'user.unlinked_account'
  | 'user.updated_account'
  | 'user.transferred_account'
  | 'user.wallet_created'
  | 'mfa.enabled'
  | 'mfa.disabled'
  | 'private_key.exported'
  | 'wallet.recovery_setup'
  | 'wallet.recovered';

interface WebhookEvent {
  type: WebhookEventType;
  user: PrivyUser;
}

// Webhook endpoint
app.post('/webhook', (req, res) => {
  const event: WebhookEvent = req.body;

  console.log(`Received webhook event: ${event.type}`);
  console.log('Event data:', JSON.stringify(event, null, 2));

  // Handle different event types
  switch (event.type) {
    case 'user.created':
      handleUserCreated(event);
      break;
    case 'user.authenticated':
      handleUserAuthenticated(event);
      break;
    case 'user.linked_account':
      handleUserLinkedAccount(event);
      break;
    case 'user.unlinked_account':
      handleUserUnlinkedAccount(event);
      break;
    case 'user.updated_account':
      handleUserUpdatedAccount(event);
      break;
    case 'user.transferred_account':
      handleUserTransferredAccount(event);
      break;
    case 'user.wallet_created':
      handleWalletCreated(event);
      break;
    case 'mfa.enabled':
      handleMfaEnabled(event);
      break;
    case 'mfa.disabled':
      handleMfaDisabled(event);
      break;
    case 'private_key.exported':
      handlePrivateKeyExported(event);
      break;
    case 'wallet.recovery_setup':
      handleWalletRecoverySetup(event);
      break;
    case 'wallet.recovered':
      handleWalletRecovered(event);
      break;
    default:
      console.log('Unknown event type:', event.type);
  }

  // Respond with 200 to acknowledge receipt
  res.status(200).json({ received: true });
});

// Event handlers
function handleUserCreated(event: WebhookEvent) {
  console.log('User created:', event.user.id);
  // Add your custom logic here
}

function handleUserAuthenticated(event: WebhookEvent) {
  console.log('User authenticated:', event.user.id);
  // Add your custom logic here
}

function handleUserLinkedAccount(event: WebhookEvent) {
  console.log('User linked account:', event.user.id);
  // Add your custom logic here
}

function handleUserUnlinkedAccount(event: WebhookEvent) {
  console.log('User unlinked account:', event.user.id);
  // Add your custom logic here
}

function handleUserUpdatedAccount(event: WebhookEvent) {
  console.log('User updated account:', event.user.id);
  // Add your custom logic here
}

function handleUserTransferredAccount(event: WebhookEvent) {
  console.log('User transferred account:', event.user.id);
  // Add your custom logic here
}

function handleWalletCreated(event: WebhookEvent) {
  console.log('Wallet created for user:', event.user.id);
  // Add your custom logic here
}

function handleMfaEnabled(event: WebhookEvent) {
  console.log('MFA enabled for user:', event.user.id);
  // Add your custom logic here
}

function handleMfaDisabled(event: WebhookEvent) {
  console.log('MFA disabled for user:', event.user.id);
  // Add your custom logic here
}

function handlePrivateKeyExported(event: WebhookEvent) {
  console.log('Private key exported by user:', event.user.id);
  // Add your custom logic here
}

function handleWalletRecoverySetup(event: WebhookEvent) {
  console.log('Wallet recovery setup for user:', event.user.id);
  // Add your custom logic here
}

function handleWalletRecovered(event: WebhookEvent) {
  console.log('Wallet recovered for user:', event.user.id);
  // Add your custom logic here
}

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Webhook server listening on port ${PORT}`);
  console.log(`Webhook endpoint: http://localhost:${PORT}/webhook`);
});