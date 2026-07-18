import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    ChartNoAxesCombined,
    CheckCircle2,
    ShieldCheck,
    Users,
} from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { dashboard, login, register } from '@/routes';

const features = [
    {
        icon: Users,
        title: 'Client workspace',
        description:
            'Keep contacts, account value, notes, and relationship health in one place.',
    },
    {
        icon: ChartNoAxesCombined,
        title: 'Live pipeline',
        description:
            'See active accounts, at-risk clients, and pipeline value at a glance.',
    },
    {
        icon: ShieldCheck,
        title: 'Secure by default',
        description:
            'Built-in authentication, passkeys, two-factor security, and account isolation.',
    },
];

export default function Welcome() {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Modern client relationship workspace" />
            <main className="min-h-screen bg-neutral-950 text-white">
                <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute -top-40 left-1/3 size-[32rem] rounded-full bg-violet-600/20 blur-3xl" />
                    <div className="absolute right-0 bottom-0 size-[28rem] rounded-full bg-cyan-500/10 blur-3xl" />
                </div>

                <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-6">
                    <header className="flex items-center justify-between py-6">
                        <Link href="/" className="flex items-center gap-3">
                            <span className="flex size-9 items-center justify-center rounded-xl bg-violet-500">
                                <AppLogoIcon className="size-5 fill-white" />
                            </span>
                            <span className="font-semibold tracking-tight">
                                ClientPulse
                            </span>
                        </Link>
                        <nav className="flex items-center gap-3">
                            {auth.user ? (
                                <Link
                                    href={dashboard()}
                                    className="rounded-full bg-white px-5 py-2 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200"
                                >
                                    Open dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={login()}
                                        className="px-3 py-2 text-sm text-neutral-300 transition hover:text-white"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href={register()}
                                        className="rounded-full bg-white px-5 py-2 text-sm font-medium text-neutral-950 transition hover:bg-neutral-200"
                                    >
                                        Get started
                                    </Link>
                                </>
                            )}
                        </nav>
                    </header>

                    <section className="grid flex-1 items-center gap-16 py-16 lg:grid-cols-[1.1fr_0.9fr]">
                        <div>
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300">
                                <CheckCircle2 className="size-3.5 text-emerald-400" />
                                Laravel 13 · Inertia 3 · React 19
                            </div>
                            <h1 className="max-w-3xl text-5xl leading-[1.02] font-semibold tracking-[-0.04em] sm:text-7xl">
                                Relationships deserve better than a spreadsheet.
                            </h1>
                            <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-400">
                                ClientPulse is a focused CRM for tracking
                                accounts, pipeline value, and relationship
                                health without enterprise complexity.
                            </p>
                            <div className="mt-9 flex flex-wrap items-center gap-4">
                                <Link
                                    href={auth.user ? dashboard() : register()}
                                    className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-6 py-3 font-medium transition hover:bg-violet-400"
                                >
                                    {auth.user
                                        ? 'Open dashboard'
                                        : 'Create an account'}
                                    <ArrowRight className="size-4" />
                                </Link>
                                {!auth.user && (
                                    <Link
                                        href={login()}
                                        className="rounded-full border border-white/15 px-6 py-3 font-medium text-neutral-200 transition hover:bg-white/5"
                                    >
                                        View your workspace
                                    </Link>
                                )}
                            </div>
                        </div>

                        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-3 shadow-2xl shadow-violet-950/50 backdrop-blur">
                            <div className="rounded-2xl border border-white/10 bg-neutral-900 p-5">
                                <div className="mb-6 flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-neutral-400">
                                            Pipeline value
                                        </p>
                                        <p className="text-3xl font-semibold">
                                            $284,500
                                        </p>
                                    </div>
                                    <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                                        +18.4%
                                    </span>
                                </div>
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        ['Active', '18'],
                                        ['At risk', '3'],
                                        ['Won', '12'],
                                    ].map(([label, value]) => (
                                        <div
                                            key={label}
                                            className="rounded-xl bg-white/5 p-3"
                                        >
                                            <p className="text-xs text-neutral-500">
                                                {label}
                                            </p>
                                            <p className="mt-1 text-xl font-medium">
                                                {value}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-5 space-y-2">
                                    {[
                                        ['Northstar Labs', 'Active', '$42k'],
                                        ['Horizon Co.', 'Lead', '$28k'],
                                        ['Vertex Studio', 'At risk', '$16k'],
                                    ].map(([company, status, value]) => (
                                        <div
                                            key={company}
                                            className="flex items-center justify-between rounded-xl border border-white/5 px-4 py-3"
                                        >
                                            <div>
                                                <p className="text-sm font-medium">
                                                    {company}
                                                </p>
                                                <p className="text-xs text-neutral-500">
                                                    {status}
                                                </p>
                                            </div>
                                            <p className="text-sm text-neutral-300">
                                                {value}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
                        {features.map(({ icon: Icon, title, description }) => (
                            <div
                                key={title}
                                className="bg-neutral-950 p-6 sm:p-8"
                            >
                                <Icon className="mb-5 size-5 text-violet-400" />
                                <h2 className="font-medium">{title}</h2>
                                <p className="mt-2 text-sm leading-6 text-neutral-500">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </section>

                    <footer className="py-8 text-center text-xs text-neutral-600">
                        ClientPulse · Built with Laravel and React
                    </footer>
                </div>
            </main>
        </>
    );
}
