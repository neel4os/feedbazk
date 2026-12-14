import type { Metadata } from "next";
import { ComingSoonView } from "./ComingSoonView";

// keep the placeholder out of search results
export const metadata: Metadata = {
    title: "Coming soon",
    robots: { index: false, follow: true },
};

export default function CreateDiscussionComingSoon() {
    return <ComingSoonView />;
}
