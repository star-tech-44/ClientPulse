import { Form, Head, Link, router, useForm } from '@inertiajs/react';
import {
    Activity,
    CircleDollarSign,
    Plus,
    Search,
    Trash2,
    Users,
} from 'lucide-react';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { dashboard } from '@/routes';

type ClientStatus = 'lead' | 'active' | 'at_risk' | 'won';

type ClientRecord = {
    id: number;
    company: string;
    contact_name: string;
    email: string;
    status: ClientStatus;
    value: string;
    last_contact_at: string | null;
    notes: string | null;
};

type PageLink = {
    url: string | null;
    label: string;
    active: boolean;
};

type ClientsPage = {
    data: ClientRecord[];
    links: PageLink[];
    from: number | null;
    to: number | null;
    total: number;
};

type DashboardProps = {
    clients: ClientsPage;
    filters: {
        search?: string;
        status?: string;
    };
    stats: {
        total: number;
        active: number;
        atRisk: number;
        pipelineValue: number;
    };
};

const statusLabels: Record<ClientStatus, string> = {
    lead: 'Lead',
    active: 'Active',
    at_risk: 'At risk',
    won: 'Won',
};

const statusStyles: Record<ClientStatus, string> = {
    lead: 'bg-sky-500/10 text-sky-700 dark:text-sky-300',
    active: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    at_risk: 'bg-amber-500/10 text-amber-700 dark:text-amber-300',
    won: 'bg-violet-500/10 text-violet-700 dark:text-violet-300',
};

const currency = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
});

export default function Dashboard({ clients, filters, stats }: DashboardProps) {
    const clientForm = useForm({
        company: '',
        contact_name: '',
        email: '',
        status: 'lead' as ClientStatus,
        value: '',
        last_contact_at: '',
        notes: '',
    });

    const submitClient = (event: React.FormEvent) => {
        event.preventDefault();
        clientForm.post('/clients', {
            preserveScroll: true,
            onSuccess: () => clientForm.reset(),
        });
    };

    const changeStatus = (client: ClientRecord, status: ClientStatus) => {
        router.put(
            `/clients/${client.id}`,
            {
                company: client.company,
                contact_name: client.contact_name,
                email: client.email,
                status,
                value: client.value,
                last_contact_at: client.last_contact_at ?? '',
                notes: client.notes ?? '',
            },
            { preserveScroll: true },
        );
    };

    return (
        <>
            <Head title="Client pipeline" />
            <div className="flex flex-1 flex-col gap-6 p-4 md:p-6">
                <div>
                    <p className="text-sm font-medium text-primary">
                        Sales workspace
                    </p>
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Client pipeline
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Track relationships, pipeline value, and account health.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    <StatCard
                        label="Total clients"
                        value={String(stats.total)}
                        icon={Users}
                    />
                    <StatCard
                        label="Active accounts"
                        value={String(stats.active)}
                        icon={Activity}
                    />
                    <StatCard
                        label="At-risk accounts"
                        value={String(stats.atRisk)}
                        icon={Activity}
                    />
                    <StatCard
                        label="Pipeline value"
                        value={currency.format(stats.pipelineValue)}
                        icon={CircleDollarSign}
                    />
                </div>

                <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
                    <Card>
                        <CardHeader>
                            <CardTitle>Accounts</CardTitle>
                            <CardDescription>
                                Search clients and update their stage inline.
                            </CardDescription>
                            <Form
                                action="/dashboard"
                                method="get"
                                className="grid gap-3 pt-3 sm:grid-cols-[1fr_10rem_auto]"
                            >
                                <div className="relative">
                                    <Search className="absolute top-2.5 left-3 size-4 text-muted-foreground" />
                                    <Input
                                        name="search"
                                        defaultValue={filters.search}
                                        placeholder="Search clients..."
                                        className="pl-9"
                                    />
                                </div>
                                <select
                                    name="status"
                                    defaultValue={filters.status ?? ''}
                                    className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                                >
                                    <option value="">All stages</option>
                                    {Object.entries(statusLabels).map(
                                        ([value, label]) => (
                                            <option key={value} value={value}>
                                                {label}
                                            </option>
                                        ),
                                    )}
                                </select>
                                <Button type="submit" variant="secondary">
                                    Filter
                                </Button>
                            </Form>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {clients.data.length === 0 ? (
                                <div className="rounded-lg border border-dashed p-10 text-center">
                                    <Users className="mx-auto mb-3 size-8 text-muted-foreground" />
                                    <p className="font-medium">
                                        No clients found
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        Add your first account or adjust the
                                        filters.
                                    </p>
                                </div>
                            ) : (
                                clients.data.map((client) => (
                                    <div
                                        key={client.id}
                                        className="grid gap-3 rounded-lg border p-4 md:grid-cols-[1fr_9rem_8rem_auto] md:items-center"
                                    >
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2">
                                                <p className="truncate font-medium">
                                                    {client.company}
                                                </p>
                                                <Badge
                                                    variant="secondary"
                                                    className={
                                                        statusStyles[
                                                            client.status
                                                        ]
                                                    }
                                                >
                                                    {
                                                        statusLabels[
                                                            client.status
                                                        ]
                                                    }
                                                </Badge>
                                            </div>
                                            <p className="truncate text-sm text-muted-foreground">
                                                {client.contact_name} ·{' '}
                                                {client.email}
                                            </p>
                                        </div>
                                        <p className="font-medium">
                                            {currency.format(
                                                Number(client.value),
                                            )}
                                        </p>
                                        <select
                                            value={client.status}
                                            onChange={(event) =>
                                                changeStatus(
                                                    client,
                                                    event.target
                                                        .value as ClientStatus,
                                                )
                                            }
                                            className="h-8 rounded-md border border-input bg-transparent px-2 text-xs"
                                            aria-label={`Stage for ${client.company}`}
                                        >
                                            {Object.entries(statusLabels).map(
                                                ([value, label]) => (
                                                    <option
                                                        key={value}
                                                        value={value}
                                                    >
                                                        {label}
                                                    </option>
                                                ),
                                            )}
                                        </select>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            aria-label={`Delete ${client.company}`}
                                            onClick={() => {
                                                if (
                                                    window.confirm(
                                                        `Delete ${client.company}?`,
                                                    )
                                                ) {
                                                    router.delete(
                                                        `/clients/${client.id}`,
                                                        {
                                                            preserveScroll: true,
                                                        },
                                                    );
                                                }
                                            }}
                                        >
                                            <Trash2 className="size-4" />
                                        </Button>
                                    </div>
                                ))
                            )}

                            {clients.links.length > 3 && (
                                <div className="flex flex-wrap gap-1 pt-2">
                                    {clients.links.map((link, index) => (
                                        <Button
                                            key={`${link.label}-${index}`}
                                            variant={
                                                link.active
                                                    ? 'default'
                                                    : 'outline'
                                            }
                                            size="sm"
                                            asChild={Boolean(link.url)}
                                            disabled={!link.url}
                                        >
                                            {link.url ? (
                                                <Link
                                                    href={link.url}
                                                    preserveScroll
                                                    dangerouslySetInnerHTML={{
                                                        __html: link.label,
                                                    }}
                                                />
                                            ) : (
                                                <span
                                                    dangerouslySetInnerHTML={{
                                                        __html: link.label,
                                                    }}
                                                />
                                            )}
                                        </Button>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <Card className="h-fit">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Plus className="size-4" />
                                Add client
                            </CardTitle>
                            <CardDescription>
                                Create a new pipeline account.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form onSubmit={submitClient} className="space-y-4">
                                <Field
                                    label="Company"
                                    name="company"
                                    value={clientForm.data.company}
                                    error={clientForm.errors.company}
                                    onChange={(value) =>
                                        clientForm.setData('company', value)
                                    }
                                />
                                <Field
                                    label="Contact"
                                    name="contact_name"
                                    value={clientForm.data.contact_name}
                                    error={clientForm.errors.contact_name}
                                    onChange={(value) =>
                                        clientForm.setData(
                                            'contact_name',
                                            value,
                                        )
                                    }
                                />
                                <Field
                                    label="Email"
                                    name="email"
                                    type="email"
                                    value={clientForm.data.email}
                                    error={clientForm.errors.email}
                                    onChange={(value) =>
                                        clientForm.setData('email', value)
                                    }
                                />
                                <Field
                                    label="Opportunity value"
                                    name="value"
                                    type="number"
                                    value={clientForm.data.value}
                                    error={clientForm.errors.value}
                                    onChange={(value) =>
                                        clientForm.setData('value', value)
                                    }
                                />
                                <div className="grid gap-2">
                                    <Label htmlFor="status">Stage</Label>
                                    <select
                                        id="status"
                                        value={clientForm.data.status}
                                        onChange={(event) =>
                                            clientForm.setData(
                                                'status',
                                                event.target
                                                    .value as ClientStatus,
                                            )
                                        }
                                        className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                                    >
                                        {Object.entries(statusLabels).map(
                                            ([value, label]) => (
                                                <option
                                                    key={value}
                                                    value={value}
                                                >
                                                    {label}
                                                </option>
                                            ),
                                        )}
                                    </select>
                                </div>
                                <Button
                                    type="submit"
                                    className="w-full"
                                    disabled={clientForm.processing}
                                >
                                    Add to pipeline
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </>
    );
}

function StatCard({
    label,
    value,
    icon: Icon,
}: {
    label: string;
    value: string;
    icon: typeof Users;
}) {
    return (
        <Card>
            <CardContent className="flex items-center justify-between pt-6">
                <div>
                    <p className="text-sm text-muted-foreground">{label}</p>
                    <p className="text-2xl font-semibold">{value}</p>
                </div>
                <div className="rounded-full bg-primary/10 p-2 text-primary">
                    <Icon className="size-5" />
                </div>
            </CardContent>
        </Card>
    );
}

function Field({
    label,
    name,
    type = 'text',
    value,
    error,
    onChange,
}: {
    label: string;
    name: string;
    type?: string;
    value: string;
    error?: string;
    onChange: (value: string) => void;
}) {
    return (
        <div className="grid gap-2">
            <Label htmlFor={name}>{label}</Label>
            <Input
                id={name}
                name={name}
                type={type}
                value={value}
                min={type === 'number' ? '0' : undefined}
                step={type === 'number' ? '0.01' : undefined}
                onChange={(event) => onChange(event.target.value)}
                required
            />
            <InputError message={error} />
        </div>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Client pipeline',
            href: dashboard(),
        },
    ],
};
