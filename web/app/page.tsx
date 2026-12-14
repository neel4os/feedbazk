"use client"
import { Hero } from "../components/landing/Hero";
import { ZeroTrustSection } from "../components/landing/ZeroTrustSection";
import { HowItWorks } from "../components/landing/HowItWorks";
import { UseCases } from "../components/landing/UseCases";
import { HonestLimits } from "../components/landing/HonestLimits";
import { Faq } from "../components/landing/Faq";
import { CtaBanner } from "../components/landing/CtaBanner";
import { Reveal } from "../components/landing/Reveal";

export default function LandingPage() {
    return (
        <>
            <Hero />
            <ZeroTrustSection />
            <Reveal><HowItWorks /></Reveal>
            <Reveal><UseCases /></Reveal>
            <HonestLimits />
            <Reveal><Faq /></Reveal>
            <Reveal><CtaBanner /></Reveal>
        </>
    );
}
