"use client"

import { useState } from 'react';
import { Stepper, Button, Group, TextInput, PasswordInput, Code, Container, Stack, Title, ActionIcon } from '@mantine/core';
import { useForm } from '@mantine/form';
import { CircleArrowDownIcon } from "@animateicons/react/lucide";
import { sendStatusCode } from 'next/dist/server/api-utils';
import { sendCode } from '../../lib/api';



export default function Demo() {
    const [active, setActive] = useState(0);
    const [loading, setLoading] = useState(false)
    const form = useForm({
        mode: 'uncontrolled',
        initialValues: {
            email: '',
        },

        validate: (values) => {
            if (active === 0) {
                return {
                    email: /^\S+@\S+$/.test(values.email) ? null : 'Invalid email',
                };
            }

            // if (active === 1) {
            //     return {
            //         name: values.name.trim().length < 2 ? 'Name must include at least 2 characters' : null,
            //         email: /^\S+@\S+$/.test(values.email) ? null : 'Invalid email',
            //     };
            // }

            return {};
        },
    });

    const nextStep = async () => {
        const result = await form.validate();
        if (result.hasErrors) return
        if (active == 0) {
            setLoading(true)
            try {
                const { email } = form.getValues();
                const response = await sendCode(email)
                if (response.status != 200) {
                    console.error(response.status)
                    return
                }
            } catch (error) {
                console.error(error)
            }
            finally {
                setLoading(false)
            }
        }

    };

    const prevStep = () => setActive((current) => (current > 0 ? current - 1 : current));
    const handleclick = () => {
        console.log("clicked")
    }
    return (
        <Container size="sm" py="xl">
            <Stack>
                <Title order={3}>Create a discussion </Title>
                <Stepper active={active}>
                    <Stepper.Step label="First step" description="Email Information">
                        <Stack>
                            <TextInput
                                mt="md"
                                label="Email"
                                placeholder="Email"
                                key={form.key('email')}
                                {...form.getInputProps('email')}
                            />
                        </Stack>
                    </Stepper.Step>

                    <Stepper.Step label="Second step" description="Code Verification">
                        <Stack>
                            <PasswordInput
                                mt="md"
                                label="Password"
                                placeholder="Password"
                            />
                            <Button mt="md">Get a Code</Button>
                        </Stack>
                    </Stepper.Step>

                    <Stepper.Step label="Final step" description="Social media">
                        <TextInput
                            label="Website"
                            placeholder="Website"
                            key={form.key('website')}
                            {...form.getInputProps('website')}
                        />
                        <TextInput
                            mt="md"
                            label="GitHub"
                            placeholder="GitHub"
                            key={form.key('github')}
                            {...form.getInputProps('github')}
                        />
                    </Stepper.Step>
                    <Stepper.Completed>
                        Completed! Form values:
                        <Code block mt="xl">
                            {JSON.stringify(form.getValues(), null, 2)}
                        </Code>
                    </Stepper.Completed>
                </Stepper>

                <Group justify="flex-end" mt="xl">
                    {active !== 0 && (
                        <Button variant="default" onClick={prevStep}>
                            Back
                        </Button>
                    )}
                    {active !== 3 && <Button loading={loading} onClick={nextStep}>Next step</Button>}
                </Group>
            </Stack>
        </Container>
    );
}