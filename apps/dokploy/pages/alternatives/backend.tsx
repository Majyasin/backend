import Head from "next/head";
import Link from "next/link";
import type { NextPage } from "next";
import {
    BarChart3,
    Check,
    GitBranch,
    Layers,
    Server,
    ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

const heroHighlights = [
    "Deploy APIs, background workers, and cron jobs from a single dashboard.",
    "Promote releases between environments with guardrails that keep traffic safe.",
    "Access observability, logs, metrics, and alerts without wiring extra tooling.",
];

type Feature = {
    title: string;
    description: string;
    icon: LucideIcon;
};

const features: Feature[] = [
    {
        title: "Backend ready deployments",
        description:
            "Ship stateless APIs, queue workers, schedulers, and supporting services with templates and repeatable blueprints.",
        icon: Server,
    },
    {
        title: "Operational visibility",
        description:
            "Understand performance in real time with container metrics, structured logs, and health probes tuned for backend workloads.",
        icon: BarChart3,
    },
    {
        title: "Security at every layer",
        description:
            "Rotate secrets automatically, isolate environments, and apply role-based access without maintaining separate control planes.",
        icon: ShieldCheck,
    },
];

type Pillar = {
    title: string;
    description: string;
    points: string[];
    icon: LucideIcon;
};

const pillars: Pillar[] = [
    {
        title: "Build workflows your team already uses",
        description:
            "Model staging, UAT, and production environments, then promote images with approvals, rollbacks, and release notes in one place.",
        points: [
            "Isolate traffic with preview environments on demand.",
            "Track what shipped, when, and who approved the rollout.",
            "Rollback instantly with snapshots and previous revisions.",
        ],
        icon: GitBranch,
    },
    {
        title: "Operate predictably across services",
        description:
            "Keep APIs, workers, and scheduled jobs aligned using policies for scaling, restart behaviour, and runtime resources.",
        points: [
            "Scale horizontally based on real usage patterns.",
            "Ensure background jobs restart safely with retry strategies.",
            "Share configuration through reusable environment groups.",
        ],
        icon: Layers,
    },
];

const BackendAlternativePage: NextPage & { theme?: string } = () => {
    return (
        <>
            <Head>
                <title>Dokploy Backend Alternative</title>
                <meta
                    name="description"
                    content="Launch and operate backend services on Dokploy with zero-friction deployments, automated operations, and deep observability."
                />
                <meta property="og:title" content="Dokploy Backend Alternative" />
                <meta
                    property="og:description"
                    content="Deploy APIs, workers, and scheduled jobs with white-glove automation, visibility, and security on Dokploy."
                />
            </Head>
            <main className="min-h-screen bg-white text-black">
                <section className="border-b border-black/10">
                    <div className="container mx-auto flex flex-col gap-10 py-20">
                        <Badge className="w-fit border border-black/10 bg-transparent text-xs font-semibold uppercase tracking-[0.3em] text-black">
                            Backend alternative
                        </Badge>
                        <div className="flex flex-col gap-6">
                            <h1 className="max-w-4xl text-4xl font-semibold leading-tight md:text-5xl">
                                Run your entire backend platform on Dokploy
                            </h1>
                            <p className="max-w-3xl text-lg text-black/70">
                                Give backend teams a predictable space to ship services, manage releases,
                                and keep infrastructure observable without juggling multiple tools or
                                complex YAML. Dokploy centralises automation so you can stay focused on
                                domain logic.
                            </p>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {heroHighlights.map((highlight) => (
                                <div
                                    key={highlight}
                                    className="flex items-start gap-3 rounded-xl border border-black/10 bg-white p-5 shadow-sm"
                                >
                                    <div className="mt-1 flex size-6 items-center justify-center rounded-full bg-black text-white">
                                        <Check className="size-4" />
                                    </div>
                                    <p className="text-sm text-black/80">{highlight}</p>
                                </div>
                            ))}
                        </div>
                        <div className="flex flex-wrap items-center gap-4">
                            <Button asChild size="lg">
                                <Link href="/register">Start deploying</Link>
                            </Button>
                            <Button
                                asChild
                                variant="outline"
                                className="border-black/20 text-black hover:bg-black/5"
                            >
                                <Link href="https://docs.dokploy.com/docs" target="_blank" rel="noreferrer">
                                    Explore documentation
                                </Link>
                            </Button>
                        </div>
                    </div>
                </section>

                <section className="border-b border-black/10">
                    <div className="container mx-auto flex flex-col gap-8 py-16">
                        <header className="flex flex-col gap-4">
                            <h2 className="text-3xl font-semibold md:text-4xl">
                                Backend teams choose Dokploy for the essentials
                            </h2>
                            <p className="max-w-3xl text-base text-black/70">
                                Everything you need to deliver resilient backend services is available out of the box—from environment cloning to audit trails.
                            </p>
                        </header>
                        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                            {features.map((feature) => (
                                <Card
                                    key={feature.title}
                                    className="h-full border-black/10 bg-white text-black shadow-md"
                                >
                                    <CardHeader className="space-y-4">
                                        <div className="flex size-12 items-center justify-center rounded-full bg-black text-white">
                                            <feature.icon className="size-6" />
                                        </div>
                                        <CardTitle className="text-xl font-semibold">
                                            {feature.title}
                                        </CardTitle>
                                        <CardDescription className="text-sm text-black/70">
                                            {feature.description}
                                        </CardDescription>
                                    </CardHeader>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="border-b border-black/10">
                    <div className="container mx-auto flex flex-col gap-8 py-16">
                        <header className="flex flex-col gap-4">
                            <h2 className="text-3xl font-semibold md:text-4xl">
                                Keep releases, operations, and teams aligned
                            </h2>
                            <p className="max-w-3xl text-base text-black/70">
                                Structure collaboration around environments and automation that match how backend teams actually build software.
                            </p>
                        </header>
                        <div className="grid gap-6 lg:grid-cols-2">
                            {pillars.map((pillar) => (
                                <div
                                    key={pillar.title}
                                    className="flex h-full flex-col gap-6 rounded-2xl border border-black/10 bg-white p-8 shadow-sm"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex size-10 items-center justify-center rounded-full bg-black text-white">
                                            <pillar.icon className="size-5" />
                                        </div>
                                        <h3 className="text-xl font-semibold">{pillar.title}</h3>
                                    </div>
                                    <p className="text-sm text-black/70">{pillar.description}</p>
                                    <ul className="space-y-3">
                                        {pillar.points.map((point) => (
                                            <li key={point} className="flex items-start gap-3 text-sm text-black/80">
                                                <div className="mt-1 flex size-5 items-center justify-center rounded-full bg-black text-white">
                                                    <Check className="size-3" />
                                                </div>
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="py-20">
                    <div className="container mx-auto">
                        <div className="flex flex-col gap-6 rounded-3xl border border-black/10 bg-white p-10 shadow-lg">
                            <Badge className="w-fit border border-black/10 bg-transparent text-xs font-semibold uppercase tracking-[0.3em] text-black">
                                Ready when you are
                            </Badge>
                            <h2 className="max-w-3xl text-3xl font-semibold md:text-4xl">
                                Move backend workloads to Dokploy in minutes
                            </h2>
                            <p className="max-w-2xl text-base text-black/70">
                                Spin up Dokploy, connect your Git provider, and import your first backend service. Templates for databases, caches, and message queues keep migrations simple.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Button asChild size="lg">
                                    <Link href="/register">Launch Dokploy Cloud</Link>
                                </Button>
                                <Button
                                    asChild
                                    variant="ghost"
                                    className="text-black hover:bg-black/5"
                                >
                                    <Link href="https://discord.com/invite/2tBnJ3jDJc" target="_blank" rel="noreferrer">
                                        Talk with the team
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
};

BackendAlternativePage.theme = "light";

export default BackendAlternativePage;
