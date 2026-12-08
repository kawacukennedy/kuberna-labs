import type { Mandate, IdScheme } from './omworld-types.js';
import { jcsHash } from './jcs.js';
import { verifyMessage } from 'ethers';

export class MandateBuilder {
  private specVersion: string;

  constructor(specVersion: string = '0.2.0') {
    this.specVersion = specVersion;
  }

  async build(options: {
    intentId: string;
    agent: string;
    agentScheme?: IdScheme;
    plan: string;
    bond?: string;
    feeQuote?: string;
    toolsDeclared?: string[];
    deadline: string;
    sign?: (hash: string) => Promise<string>;
  }): Promise<Mandate> {
    const planHash = await jcsHash(options.plan);

    const mandate: Mandate = {
      spec_version: this.specVersion,
      intent_id: options.intentId,
      agent: options.agent,
      agent_scheme: options.agentScheme || 'erc-8004',
      plan_hash: planHash,
      bond: options.bond || '0',
      fee_quote: options.feeQuote || '0',
      tools_declared: options.toolsDeclared || [],
      deadline: options.deadline,
      issued_at: new Date().toISOString(),
    };

    if (options.sign) {
      const hash = await mandateSigningPreimage(mandate);
      mandate.signature = await options.sign(hash);
    }

    return mandate;
  }

  async computePlanHash(plan: string): Promise<string> {
    return jcsHash(plan);
  }
}

/**
 * Reports whether a mandate carries a signature.
 *
 * This is a presence check ONLY. Signature material is opaque here (the SDK
 * does not know the agent's key or signature scheme), so this function cannot
 * and does not establish that a mandate is authentic. Callers must verify the
 * signature against the agent's registered public key themselves; treat any
 * caller that assumes this implies validity as vulnerable.
 */
export function hasMandateSignature(mandate: Mandate): boolean {
  return mandate.signature !== undefined && mandate.signature.length > 0;
}

/**
 * Verifies a mandate signature against the agent's expected signing key and
 * the canonical mandate pre-image.
 *
 * This is the cryptographic counterpart to {@link hasMandateSignature}. It does
 * not trust the presence of `mandate.signature`; instead it recomputes the
 * mandate pre-image and verifies the signature against `expectedPublicKey`.
 *
 * The `expectedPublicKey` form depends on `agentScheme`. For `erc-8004` the SDK
 * currently treats the key as an ethereum-style address (lowercase hex) and
 * verifies with {@link recoverSignerFromPersonalMessage}. Other schemes are
 * future work and currently fail closed.
 *
 * @throws If `agentScheme` is unsupported or the key cannot be parsed.
 * @throws If the signature is malformed or does not match the pre-image/key.
 */
export async function verifyMandateSignature(
  mandate: Mandate,
  expectedPublicKey: string,
  agentScheme?: IdScheme
): Promise<boolean> {
  const scheme = agentScheme ?? mandate.agent_scheme;
  const publicKey = normalizeErc8004PublicKey(expectedPublicKey, scheme);
  const preImage = await mandateSigningPreimage(mandate);

  return recoverSignerFromPersonalMessage(mandate.signature ?? '', preImage, publicKey);
}

function normalizeErc8004PublicKey(key: string, scheme: IdScheme): string {
  if (scheme === 'erc-8004') {
    return ethersAddr(key);
  }
  throw new Error(`Unsupported agent scheme for mandate verification: ${scheme}`);
}

function ethersAddr(hex: string): string {
  const a = hex.startsWith('0x') ? hex.slice(2) : hex;
  if (!/^[0-9a-fA-F]{40}$/.test(a)) {
    throw new Error('Expected a 20-byte ethereum address for erc-8004 mandate verification');
  }
  return '0x' + a.toLowerCase();
}

function recoverSignerFromPersonalMessage(signature: string, message: string, expectedSigner: string): boolean {
  if (!signature || !signature.startsWith('0x')) {
    return false;
  }
  try {
    const signer = verifyMessage(message, signature);
    return signer.toLowerCase() === expectedSigner.toLowerCase();
  } catch {
    return false;
  }
}

/**
 * Canonical pre-image of a mandate, i.e. the mandate with its signature
 * removed. Exposed so callers can compute the exact bytes an agent must have
 * signed in order to verify a mandate.
 */
export async function mandateSigningPreimage(mandate: Mandate): Promise<string> {
  const unsigned = { ...mandate };
  delete unsigned.signature;
  return jcsHash(unsigned);
}
