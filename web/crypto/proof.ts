import  type { Identity } from "@semaphore-protocol/identity";
import { Group } from "@semaphore-protocol/group";
import { generateProof } from "@semaphore-protocol/proof";

const ARTIFACTS = {
    wasm: "/semaphore/semaphore-10.wasm",
    zkey: "/semaphore/semaphore-10.zkey",
}

export function makeProof(identity: Identity, commitments: string[], message: string, scope: string) {
    const group = new Group(commitments)
    return generateProof(identity, group, message, scope, 10, ARTIFACTS)
}