// src/services/crypto.ts

export const cryptoService = {
  /**
   * Generates a new ECDSA key pair for signing.
   */
  generateKeyPair: async (): Promise<{ privateKey: JsonWebKey, publicKey: JsonWebKey }> => {
    const keyPair = await window.crypto.subtle.generateKey(
      {
        name: 'ECDSA',
        namedCurve: 'P-256'
      },
      true,
      ['sign', 'verify']
    );

    const privateKey = await window.crypto.subtle.exportKey('jwk', keyPair.privateKey);
    const publicKey = await window.crypto.subtle.exportKey('jwk', keyPair.publicKey);

    return { privateKey, publicKey };
  },

  /**
   * Signs a message with a private key.
   * @param privateKey The private key to sign with.
   * @param data The data to sign.
   * @returns The signature as a hex string.
   */
  sign: async (privateKey: JsonWebKey, data: string): Promise<string> => {
    const key = await window.crypto.subtle.importKey(
      'jwk',
      privateKey,
      {
        name: 'ECDSA',
        namedCurve: 'P-256'
      },
      true,
      ['sign']
    );

    const encoder = new TextEncoder();
    const encodedData = encoder.encode(data);

    const signature = await window.crypto.subtle.sign(
      {
        name: 'ECDSA',
        hash: { name: 'SHA-256' }
      },
      key,
      encodedData
    );
    
    const signatureArray = Array.from(new Uint8Array(signature));
    return signatureArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }
};
