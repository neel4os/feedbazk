import { Identity } from "@semaphore-protocol/identity";

export function createIdentity() {
    const identity = new Identity();
    //showPublickeyPrivateKeyAndCommitment(identity);
    return identity;
}

export function commitmentOf(identity: Identity) {
    return identity.commitment.toString();
}

function showPublickeyPrivateKeyAndCommitment(identity: Identity) {
    const publicKey = identity.publicKey;
    const privateKey = identity.privateKey;
    const commitment = identity.commitment;
    console.log("Public Key:", publicKey);
    console.log("Private Key:", privateKey);
    console.log("Commitment:", commitment);
    //return `Public Key: ${publicKey}\nPrivate Key: ${privateKey}\nCommitment: ${commitment}`;
}