import { Head, Link } from '@inertiajs/react'
import { ChevronRight, Home, ArrowLeft, Upload, Download, Database, X } from 'lucide-react'
import { useState } from 'react'
import { ExportDialog } from '@/components/migration/ExportDialog'
import { ImportWizard } from '@/components/migration/ImportWizard'
import { MigrationWizard } from '@/components/migration/MigrationWizard'

const IMPORTABLE_ENTITIES = [
    { key: 'items', label: 'Items/Products', icon: '📦' },
    { key: 'customers', label: 'Customers', icon: '👥' },
    { key: 'suppliers', label: 'Suppliers', icon: '🏢' },
    { key: 'categories', label: 'Categories', icon: '📂' },
    { key: 'vehicles', label: 'Vehicles', icon: '🚗' },
    { key: 'service-types', label: 'Service Types', icon: '🔧' },
]

const EXPORTABLE_ENTITIES = [
    ...IMPORTABLE_ENTITIES,
    { key: 'sales', label: 'Sales', icon: '💰' },
    { key: 'purchases', label: 'Purchases', icon: '📋' },
    { key: 'work-orders', label: 'Work Orders', icon: '🔧' },
    { key: 'appointments', label: 'Appointments', icon: '📅' },
]

export default function MigrationPage() {
    const [activeTab, setActiveTab] = useState<'platform' | 'import' | 'export'>('platform')
    const [importEntity, setImportEntity] = useState<string | null>(null)
    const [exportEntity, setExportEntity] = useState<{ name: string; label: string } | null>(null)
    const [showExportDialog, setShowExportDialog] = useState(false)

    const tabs = [
        { key: 'platform' as const, label: 'Platform Migration', icon: Database },
        { key: 'import' as const, label: 'Import CSV/Excel', icon: Upload },
        { key: 'export' as const, label: 'Export Data', icon: Download },
    ]

    return (
        <>
            <Head title="Data Migration" />
            <div className="space-y-6">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-1.5 text-sm text-gray-500 dark:text-gray-400">
                    <Link href="/dashboard" className="hover:text-gray-700 dark:hover:text-gray-300"><Home size={14} /></Link>
                    <ChevronRight size={14} />
                    <Link href="/settings" className="hover:text-gray-700 dark:hover:text-gray-300">Settings</Link>
                    <ChevronRight size={14} />
                    <span className="text-gray-900 dark:text-white font-medium">Data Migration</span>
                </nav>

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Link href="/settings" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded" title="Back to Settings">
                            <ArrowLeft size={20} className="text-gray-600 dark:text-gray-400" />
                        </Link>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Data Migration</h1>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                Import from other platforms, CSV files, or export your data
                            </p>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="border-b border-gray-200 dark:border-gray-700">
                    <nav className="flex gap-6">
                        {tabs.map(tab => (
                            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                                className={`flex items-center gap-2 px-1 py-4 text-sm font-medium border-b-2 transition-colors ${
                                    activeTab === tab.key
                                        ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                                        : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                                }`}>
                                <tab.icon className="w-4 h-4" />
                                {tab.label}
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Tab Content */}
                {activeTab === 'platform' && (
                    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            Migrate from Accounting Software
                        </h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                            Connect your existing accounting software to automatically import customers, items, vendors, and invoices.
                        </p>
                        <MigrationWizard />
                    </div>
                )}

                {activeTab === 'import' && !importEntity && (
                    <div className="space-y-4">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Import from CSV or Excel</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Select the type of data you want to import.</p>
                        <div className="grid grid-cols-3 gap-4">
                            {IMPORTABLE_ENTITIES.map(entity => (
                                <button key={entity.key} onClick={() => setImportEntity(entity.key)}
                                    className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 text-left hover:shadow-md transition-shadow">
                                    <p className="text-3xl mb-2">{entity.icon}</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{entity.label}</p>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'import' && importEntity && (
                    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <button onClick={() => setImportEntity(null)} className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                                    <ArrowLeft size={18} className="text-gray-600 dark:text-gray-400" />
                                </button>
                                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    Import {IMPORTABLE_ENTITIES.find(e => e.key === importEntity)?.label}
                                </h2>
                            </div>
                        </div>
                        <ImportWizard
                            entityName={importEntity}
                            entityLabel={IMPORTABLE_ENTITIES.find(e => e.key === importEntity)?.label || ''}
                            onComplete={() => setImportEntity(null)}
                            onClose={() => setImportEntity(null)}
                        />
                    </div>
                )}

                {activeTab === 'export' && (
                    <div className="space-y-4">
                        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Export Your Data</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Select the type of data to export as CSV or Excel.</p>
                        <div className="grid grid-cols-3 gap-4">
                            {EXPORTABLE_ENTITIES.map(entity => (
                                <button key={entity.key} onClick={() => {
 setExportEntity({ name: entity.key, label: entity.label }); setShowExportDialog(true) 
}}
                                    className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 text-left hover:shadow-md transition-shadow">
                                    <p className="text-3xl mb-2">{entity.icon}</p>
                                    <p className="font-medium text-gray-900 dark:text-white">{entity.label}</p>
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {showExportDialog && exportEntity && (
                <ExportDialog
                    entityName={exportEntity.name}
                    entityLabel={exportEntity.label}
                    isOpen={showExportDialog}
                    onClose={() => {
 setShowExportDialog(false); setExportEntity(null) 
}}
                />
            )}
        </>
    )
}
