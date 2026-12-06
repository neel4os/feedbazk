import { verifyProof } from "@semaphore-protocol/proof";
export async function POST(req: Request) {
    let body: Body;
    body = await req.json();
    const {proof} = body;
    let valid = false;
    try {
        valid = await verifyProof(proof);
    } catch (e) {
        console.error("Error verifying proof:", e);
        valid = false;
    }
    return Response.json({ valid, nullifier: proof.nullifier });
}