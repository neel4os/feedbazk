"use client"

import { Container, Stack, Button, Center } from "@mantine/core"
import { commitmentOf, createIdentity } from "../../../crypto/identity"
import { makeProof } from "../../../crypto/proof"
import { json } from "stream/consumers"

export default function ThrowProofTesting() {
    async function run() {
        try {
            const ids = [createIdentity(), createIdentity()]
            const commitments = ids.map(commitmentOf)
            const t0 = performance.now()
            const proof = await makeProof(ids[0], commitments, "hello", "post:test")
            const proofMs = Math.round(performance.now() - t0)
            console.log(proof)
            console.log(proofMs)
            const body = {
                //proof: {...proof, message: (BigInt(proof.message)+1n).toString},
                proof: proof,
                expected_root: proof.merkleTreeRoot,
                expected_scope: proof.scope,
                expected_message: proof.message
            }
            const res = await fetch("http://localhost:1323/api/dev/verify", {
                method: "POST",
                headers: {"Content-Type" : "application/json"},
                body: JSON.stringify(body)
            })
            const result = res.json()
            console.log(result)
        }
        catch {

        }
        finally {

        }
    }
    return <>
        <Center>
            <Container size="md" py="md">
                <Stack>
                    <Button onClick={run}>Identity</Button>
                </Stack>
            </Container>.
        </Center>
    </>
}