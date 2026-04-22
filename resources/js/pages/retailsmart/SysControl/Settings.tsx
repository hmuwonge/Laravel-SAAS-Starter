import { router } from '@inertiajs/react'
import { Select, Input, InputNumber, Switch, DatePicker, Table, Button, Modal, Form, Card, Space, Tag as AntTag, Tooltip } from '@/components/ui/select'; import { Input } from '@/components/ui/input'; import { Button } from '@/components/ui/button'; import { Switch } from '@/components/ui/switch'; import { DatePicker } from '@/components/ui/date-picker'
import dayjs from 'dayjs'
import { Settings, DollarSign, Tag, Phone, Sparkles, Copy, Trash2, Plus, HardDrive, Cloud, Database, CheckCircle, TestTube } from 'lucide-react'
import { useState } from 'react'
import AdminLayout from '@/components/AdminLayout'

interface Props {
  settings: Record<string, any>
  coupons: { data: any[]; links: any[] }
  pricingTiers: any[]
  storageSettings?: any[]
}

export default function SettingsPage({ settings, coupons = { data: [], links: [] }, storageSettings = [] }: Props) {
    const [activeTab, setActiveTab] = useState('general');
    
    // Storage modal state
    const [showStorageModal, setShowStorageModal] = useState(false);
    const [editingStorage, setEditingStorage] = useState<any>(null);
    const [storageForm, setStorageForm] = useState({
        driver: 'local',
        config: {} as any,
        is_active: true,
        is_default: false,
    });

    // General tab
    const [announcement, setAnnouncement] = useState({
        enabled: settings.system_announcement?.enabled || false,
        type: settings.system_announcement?.type || 'info',
        message: settings.system_announcement?.message || '',
    });
    const [bankDetails, setBankDetails] = useState({
        bank_name: settings.bank_details?.bank_name || '',
        account_name: settings.bank_details?.account_name || '',
        account_number: settings.bank_details?.account_number || '',
        branch: settings.bank_details?.branch || '',
        swift_code: settings.bank_details?.swift_code || '',
        iban: settings.bank_details?.iban || '',
    });

    // Billing tab
    const [billing, setBilling] = useState({
        lockout_grace_days: settings.billing?.lockout_grace_days || 7,
        auto_deletion_days: settings.billing?.auto_deletion_days || 30,
        storage_warning_percent:
            settings.billing?.storage_warning_percent || 80,
        storage_critical_percent:
            settings.billing?.storage_critical_percent || 95,
    });

    // Contact tab
    const [contact, setContact] = useState({
        email: settings.contact?.email || '',
        phone: settings.contact?.phone || '',
        whatsapp: settings.contact?.whatsapp || '',
        address: settings.contact?.address || '',
        company_name: settings.contact?.company_name || '',
        business_hours: settings.contact?.business_hours || '',
    });

    // Promotions tab
    const [seasonalOffer, setSeasonalOffer] = useState({
        enabled: settings.seasonal_offer?.enabled || false,
        title: settings.seasonal_offer?.title || '',
        description: settings.seasonal_offer?.description || '',
        discount_percent: settings.seasonal_offer?.discountPercent || 0,
        valid_until: settings.seasonal_offer?.validUntil || '',
        badge_text: settings.seasonal_offer?.badge_text || 'SALE',
        applicable_tiers: settings.seasonal_offer?.applicable_tiers || [],
        show_on_landing: settings.seasonal_offer?.show_on_landing ?? true,
        show_on_pricing: settings.seasonal_offer?.show_on_pricing ?? true,
    });

    // Coupon form
    const [showCouponForm, setShowCouponForm] = useState(false);
    const [editingCoupon, setEditingCoupon] = useState<any>(null);
    const [couponForm, setCouponForm] = useState({
        code: '',
        description: '',
        discount_type: 'percentage',
        discount_value: 0,
        max_uses: null as number | null,
        max_uses_per_account: null as number | null,
        valid_from: '',
        valid_until: '',
        is_active: true,
        applicable_tiers: [] as string[],
        min_billing_cycle: '',
    });

    const saveGeneral = () => {
        router.patch('/admin/settings/general', {
            system_announcement: announcement,
            bank_details: bankDetails,
        });
    };

    const saveBilling = () => {
        router.patch('/admin/settings/billing', billing);
    };

    const saveContact = () => {
        router.patch('/admin/settings/contact', contact);
    };

    const savePromotions = () => {
        router.patch('/admin/settings/promotions', seasonalOffer);
    };

    const saveCoupon = () => {
        if (editingCoupon) {
            router.patch(`/admin/coupons/${editingCoupon.id}`, couponForm);
        } else {
            router.post('/admin/coupons', couponForm);
        }

        setShowCouponForm(false);
        setEditingCoupon(null);
        setCouponForm({
            code: '',
            description: '',
            discount_type: 'percentage',
            discount_value: 0,
            max_uses: null,
            max_uses_per_account: null,
            valid_from: '',
            valid_until: '',
            is_active: true,
            applicable_tiers: [],
            min_billing_cycle: '',
        });
    };

    const deleteCoupon = (id: string) => {
        if (confirm('Delete this coupon?')) {
            router.delete(`/admin/coupons/${id}`);
        }
    };

    // Storage functions
    const openAddStorage = () => {
        setEditingStorage(null);
        setStorageForm({
            driver: 'local',
            config: {},
            is_active: true,
            is_default: false,
        });
        setShowStorageModal(true);
    };

    const openEditStorage = (storage: any) => {
        setEditingStorage(storage);
        setStorageForm({
            driver: storage.driver,
            config: storage.config || {},
            is_active: storage.is_active,
            is_default: storage.is_default,
        });
        setShowStorageModal(true);
    };

    const saveStorage = () => {
        if (editingStorage) {
            router.patch(`/admin/storage-settings/${editingStorage.id}`, storageForm);
        } else {
            router.post('/admin/storage-settings', storageForm);
        }
        setShowStorageModal(false);
        setEditingStorage(null);
        setStorageForm({
            driver: 'local',
            config: {},
            is_active: true,
            is_default: false,
        });
    };

    const deleteStorage = (id: string) => {
        if (confirm('Are you sure you want to delete this storage configuration?')) {
            router.delete(`/admin/storage-settings/${id}`);
        }
    };

    const setDefaultStorage = (id: string) => {
        router.patch(`/admin/storage-settings/${id}/set-default`);
    };

    const testStorageConnection = (id: string) => {
        router.post(`/admin/storage-settings/${id}/test`);
    };

    const toggleCouponActive = (id: string) => {
        router.patch(`/admin/coupons/${id}/toggle`);
    };

    const copyCouponCode = (code: string) => {
        navigator.clipboard.writeText(code);
        alert('Coupon code copied!');
    };

    const tabs = [
        { id: 'general', label: 'General', icon: Settings },
        { id: 'billing', label: 'Billing', icon: DollarSign },
        { id: 'discounts', label: 'Discounts', icon: Tag },
        { id: 'contact', label: 'Contact & Branding', icon: Phone },
        { id: 'promotions', label: 'Promotions', icon: Sparkles },
        { id: 'storage', label: 'Storage', icon: HardDrive },
    ];

    return (
        <AdminLayout title="Settings" currentPage="settings">
            <div className="space-y-6">
                {/* Page Header */}
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                        <Settings className="w-6 h-6" />
                        System Settings
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">Configure global system settings</p>
                </div>

                {/* Tabs */}
                <div className="flex gap-1 border-b border-gray-200 dark:border-gray-700 mb-6 overflow-x-auto">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap ${
                                activeTab === tab.id
                                    ? 'border-blue-600 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
                            }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* General Tab */}
                {activeTab === 'general' && (
                    <div className="space-y-8">
                        {/* System Announcement */}
                        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700">
                            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                    System Announcement
                                </h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                    Display a banner message to all users
                                </p>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="flex items-center gap-3">
                                    <Switch
                                        checked={announcement.enabled}
                                        onChange={(checked) =>
                                            setAnnouncement({
                                                ...announcement,
                                                enabled: checked,
                                            })
                                        }
                                    />
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                                        Enable announcement
                                    </label>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Announcement Type
                                    </label>
                                    <Select
                                        value={announcement.type}
                                        onChange={(value) =>
                                            setAnnouncement({
                                                ...announcement,
                                                type: value,
                                            })
                                        }
                                        options={[
                                            { value: 'info', label: 'Info (Blue)' },
                                            { value: 'warning', label: 'Warning (Yellow)' },
                                            { value: 'error', label: 'Critical (Red)' },
                                        ]}
                                        className="w-full sys-control-select"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                        Message
                                    </label>
                                    <Input.TextArea
                                        value={announcement.message}
                                        onChange={(value) =>
                                            setAnnouncement({
                                                ...announcement,
                                                message: value,
                                            })
                                        }
                                        rows={3}
                                        placeholder="Enter the announcement message..."
                                        className="sys-control-textarea"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Bank Details */}
                        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700">
                            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                    Bank Details for Payments
                                </h2>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                    These details will be shown to users when they submit bank deposits
                                </p>
                            </div>
                            <div className="p-6 space-y-4">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Bank Name
                                        </label>
                                        <Input
                                            value={bankDetails.bank_name}
                                            onChange={(e) =>
                                                setBankDetails({
                                                    ...bankDetails,
                                                    bank_name: e.target.value,
                                                })
                                            }
                                            placeholder="e.g., Commercial Bank of Ceylon"
                                            className="sys-control-input"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Account Number
                                        </label>
                                        <Input
                                            value={bankDetails.account_number}
                                            onChange={(e) =>
                                                setBankDetails({
                                                    ...bankDetails,
                                                    account_number: e.target.value,
                                                })
                                            }
                                            placeholder="e.g., 8012345678"
                                            className="sys-control-input"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Account Name
                                        </label>
                                        <Input
                                            value={bankDetails.account_name}
                                            onChange={(e) =>
                                                setBankDetails({
                                                    ...bankDetails,
                                                    account_name: e.target.value,
                                                })
                                            }
                                            placeholder="e.g., Smart POS Solutions (Pvt) Ltd"
                                            className="sys-control-input"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Branch Name
                                        </label>
                                        <Input
                                            value={bankDetails.branch}
                                            onChange={(e) =>
                                                setBankDetails({
                                                    ...bankDetails,
                                                    branch: e.target.value,
                                                })
                                            }
                                            placeholder="e.g., Colombo Main Branch"
                                            className="sys-control-input"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            SWIFT Code (Optional)
                                        </label>
                                        <Input
                                            value={bankDetails.swift_code}
                                            onChange={(e) =>
                                                setBankDetails({
                                                    ...bankDetails,
                                                    swift_code: e.target.value,
                                                })
                                            }
                                            placeholder="e.g., CABORLX"
                                            className="sys-control-input"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            IBAN
                                        </label>
                                        <Input
                                            value={bankDetails.iban}
                                            onChange={(e) =>
                                                setBankDetails({
                                                    ...bankDetails,
                                                    iban: e.target.value,
                                                })
                                            }
                                            className="sys-control-input"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Save button for General tab */}
                        <div className="flex gap-3">
                            <button
                                onClick={saveGeneral}
                                className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-800 transition-colors dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200"
                            >
                                Save General Settings
                            </button>
                        </div>
                    </div>
                )}

                {/* Billing Tab */}
                {activeTab === 'billing' && (
                    <div className="space-y-8">
                        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700">
                            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                                <h2 className="font-semibold text-gray-900 dark:text-white">
                                    Billing Configuration
                                </h2>
                            </div>
                            <div className="p-6">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Lockout Grace Period (Days)
                                        </label>
                                        <InputNumber
                                            value={billing.lockout_grace_days}
                                            onChange={(value) =>
                                                setBilling({
                                                    ...billing,
                                                    lockout_grace_days: value ?? 0,
                                                })
                                            }
                                            className="sys-control-input-number"
                                            min={0}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Auto-Deletion After (Days)
                                        </label>
                                        <InputNumber
                                            value={billing.auto_deletion_days}
                                            onChange={(value) =>
                                                setBilling({
                                                    ...billing,
                                                    auto_deletion_days: value ?? 0,
                                                })
                                            }
                                            className="sys-control-input-number"
                                            min={0}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Storage Warning Threshold (%)
                                        </label>
                                        <InputNumber
                                            value={billing.storage_warning_percent}
                                            onChange={(value) =>
                                                setBilling({
                                                    ...billing,
                                                    storage_warning_percent: value ?? 0,
                                                })
                                            }
                                            className="sys-control-input-number"
                                            min={0}
                                            max={100}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                            Storage Critical Threshold (%)
                                        </label>
                                        <InputNumber
                                            value={billing.storage_critical_percent}
                                            onChange={(value) =>
                                                setBilling({
                                                    ...billing,
                                                    storage_critical_percent: value ?? 0,
                                                })
                                            }
                                            className="sys-control-input-number"
                                            min={0}
                                            max={100}
                                        />
                                    </div>
                                </div>
                                <div className="flex gap-3 mt-6">
                                    <button
                                        onClick={saveBilling}
                                        className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded hover:bg-gray-800 transition-colors dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200"
                                    >
                                        Save Billing Settings
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Discounts Tab */}
                {activeTab === 'discounts' && (
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-semibold">
                                Coupon Codes
                            </h2>
                            <button
                                onClick={() => setShowCouponForm(true)}
                                className="flex items-center gap-2 rounded bg-purple-600 px-4 py-2 text-white hover:bg-purple-700"
                            >
                                <Plus className="h-4 w-4" /> Create Coupon
                            </button>
                        </div>

                        {/* Coupon Form Modal */}
                        {showCouponForm && (
                            <div
                                className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                                onClick={() => {
                                    setShowCouponForm(false);
                                    setEditingCoupon(null);
                                }}
                            >
                                <div
                                    className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white dark:bg-gray-800"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <div className="border-b p-6 dark:border-gray-700">
                                        <h3 className="text-xl font-semibold">
                                            {editingCoupon
                                                ? 'Edit Coupon'
                                                : 'Create Coupon'}
                                        </h3>
                                    </div>
                                    <div className="space-y-4 p-6">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="mb-1 block text-sm font-medium">
                                                    Coupon Code *
                                                </label>
                                                <Input
                                                    value={couponForm.code}
                                                    onChange={(e) =>
                                                        setCouponForm({
                                                            ...couponForm,
                                                            code: e.target.value.toUpperCase(),
                                                        })
                                                    }
                                                    className="sys-control-input"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="mb-1 block text-sm font-medium">
                                                    Discount Type *
                                                </label>
                                                <Select
                                                    value={couponForm.discount_type}
                                                    onChange={(value) =>
                                                        setCouponForm({
                                                            ...couponForm,
                                                            discount_type: value,
                                                        })
                                                    }
                                                    options={[
                                                        { value: 'percentage', label: 'Percentage (%)' },
                                                        { value: 'fixed', label: 'Fixed Amount' },
                                                    ]}
                                                    className="w-full sys-control-select"
                                                />
                                            </div>
                                            <div>
                                                <label className="mb-1 block text-sm font-medium">
                                                    Discount Value *
                                                </label>
                                                <InputNumber
                                                    value={couponForm.discount_value}
                                                    onChange={(value) =>
                                                        setCouponForm({
                                                            ...couponForm,
                                                            discount_value: value ?? 0,
                                                        })
                                                    }
                                                    className="sys-control-input-number"
                                                    min={0}
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="mb-1 block text-sm font-medium">
                                                    Max Uses
                                                </label>
                                                <InputNumber
                                                    value={couponForm.max_uses ?? undefined}
                                                    onChange={(value) =>
                                                        setCouponForm({
                                                            ...couponForm,
                                                            max_uses: value ?? null,
                                                        })
                                                    }
                                                    className="sys-control-input-number"
                                                    min={1}
                                                />
                                            </div>
                                            <div>
                                                <label className="mb-1 block text-sm font-medium">
                                                    Max Uses Per Account
                                                </label>
                                                <InputNumber
                                                    value={couponForm.max_uses_per_account ?? undefined}
                                                    onChange={(value) =>
                                                        setCouponForm({
                                                            ...couponForm,
                                                            max_uses_per_account: value ?? null,
                                                        })
                                                    }
                                                    className="sys-control-input-number"
                                                    min={1}
                                                />
                                            </div>
                                            <div>
                                                <label className="mb-1 block text-sm font-medium">
                                                    Min Billing Cycle
                                                </label>
                                                <Select
                                                    value={couponForm.min_billing_cycle}
                                                    onChange={(value) =>
                                                        setCouponForm({
                                                            ...couponForm,
                                                            min_billing_cycle: value,
                                                        })
                                                    }
                                                    options={[
                                                        { value: '', label: 'Any' },
                                                        { value: 'monthly', label: 'Monthly' },
                                                        { value: 'yearly', label: 'Yearly' },
                                                    ]}
                                                    className="w-full sys-control-select"
                                                />
                                            </div>
                                            <div>
                                                <label className="mb-1 block text-sm font-medium">
                                                    Valid From
                                                </label>
                                                <DatePicker
                                                    showTime
                                                    value={couponForm.valid_from ? dayjs(couponForm.valid_from) : null}
                                                    onChange={(date) =>
                                                        setCouponForm({
                                                            ...couponForm,
                                                            valid_from: date ? date.format('YYYY-MM-DDTHH:mm') : '',
                                                        })
                                                    }
                                                    className="sys-control-date-picker"
                                                />
                                            </div>
                                            <div>
                                                <label className="mb-1 block text-sm font-medium">
                                                    Valid Until
                                                </label>
                                                <DatePicker
                                                    showTime
                                                    value={couponForm.valid_until ? dayjs(couponForm.valid_until) : null}
                                                    onChange={(date) =>
                                                        setCouponForm({
                                                            ...couponForm,
                                                            valid_until: date ? date.format('YYYY-MM-DDTHH:mm') : '',
                                                        })
                                                    }
                                                    className="sys-control-date-picker"
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="mb-1 block text-sm font-medium">
                                                Description
                                            </label>
                                            <Input.TextArea
                                                value={couponForm.description}
                                                onChange={(value) =>
                                                    setCouponForm({
                                                        ...couponForm,
                                                        description: value,
                                                    })
                                                }
                                                className="sys-control-textarea"
                                                rows={2}
                                            />
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Switch
                                                checked={couponForm.is_active}
                                                onChange={(checked) =>
                                                    setCouponForm({
                                                        ...couponForm,
                                                        is_active: checked,
                                                    })
                                                }
                                            />
                                            <label className="text-sm font-medium">
                                                Active
                                            </label>
                                        </div>
                                    </div>
                                    <div className="flex justify-end gap-2 border-t p-6 dark:border-gray-700">
                                        <button
                                            onClick={() => {
                                                setShowCouponForm(false);
                                                setEditingCoupon(null);
                                            }}
                                            className="rounded border px-4 py-2"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={saveCoupon}
                                            className="rounded bg-purple-600 px-4 py-2 text-white hover:bg-purple-700"
                                        >
                                            {editingCoupon
                                                ? 'Update'
                                                : 'Create'}{' '}
                                            Coupon
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Coupons Table */}
                        <div className="overflow-hidden rounded-lg border bg-white dark:bg-gray-800">
                            <table className="w-full">
                                <thead className="bg-gray-50 dark:bg-gray-700">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                            Code
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                            Discount
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                            Uses
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                            Valid Until
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                            Status
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y">
                                    {coupons.data.map((coupon: any) => (
                                        <tr
                                            key={coupon.id}
                                            className="hover:bg-gray-50 dark:hover:bg-gray-700/50"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <code className="rounded bg-gray-100 px-2 py-1 font-mono text-sm dark:bg-gray-700">
                                                        {coupon.code}
                                                    </code>
                                                    <button
                                                        onClick={() =>
                                                            copyCouponCode(
                                                                coupon.code,
                                                            )
                                                        }
                                                        className="p-1 hover:text-purple-600"
                                                    >
                                                        <Copy className="h-3 w-3" />
                                                    </button>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm">
                                                {coupon.discount_type ===
                                                'percentage'
                                                    ? `${coupon.discount_value}%`
                                                    : `$${coupon.discount_value}`}
                                            </td>
                                            <td className="px-6 py-4 text-sm">
                                                {coupon.max_uses
                                                    ? `${coupon.times_used}/${coupon.max_uses}`
                                                    : `${coupon.times_used}/∞`}
                                                {coupon.max_uses_per_account && (
                                                    <span className="block text-xs text-gray-500">
                                                        (
                                                        {
                                                            coupon.max_uses_per_account
                                                        }{' '}
                                                        per account)
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-sm">
                                                {coupon.valid_until
                                                    ? new Date(
                                                          coupon.valid_until,
                                                      ).toLocaleDateString()
                                                    : 'No expiry'}
                                            </td>
                                            <td className="px-6 py-4">
                                                <button
                                                    onClick={() =>
                                                        toggleCouponActive(
                                                            coupon.id,
                                                        )
                                                    }
                                                    className={`rounded-full px-2 py-1 text-xs font-medium ${coupon.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}
                                                >
                                                    {coupon.is_active
                                                        ? 'Active'
                                                        : 'Inactive'}
                                                </button>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => {
                                                            setEditingCoupon(
                                                                coupon,
                                                            );
                                                            setCouponForm({
                                                                code: coupon.code,
                                                                description:
                                                                    coupon.description ||
                                                                    '',
                                                                discount_type:
                                                                    coupon.discount_type,
                                                                discount_value:
                                                                    coupon.discount_value,
                                                                max_uses:
                                                                    coupon.max_uses,
                                                                max_uses_per_account:
                                                                    coupon.max_uses_per_account,
                                                                valid_from:
                                                                    coupon.valid_from
                                                                        ? coupon.valid_from.slice(
                                                                              0,
                                                                              16,
                                                                          )
                                                                        : '',
                                                                valid_until:
                                                                    coupon.valid_until
                                                                        ? coupon.valid_until.slice(
                                                                              0,
                                                                              16,
                                                                          )
                                                                        : '',
                                                                is_active:
                                                                    coupon.is_active,
                                                                applicable_tiers:
                                                                    coupon.applicable_tiers ||
                                                                    [],
                                                                min_billing_cycle:
                                                                    coupon.min_billing_cycle ||
                                                                    '',
                                                            });
                                                            setShowCouponForm(
                                                                true,
                                                            );
                                                        }}
                                                        className="p-1 hover:text-blue-600"
                                                    >
                                                        <span className="text-xs">
                                                            Edit
                                                        </span>
                                                    </button>
                                                    <button
                                                        onClick={() =>
                                                            deleteCoupon(
                                                                coupon.id,
                                                            )
                                                        }
                                                        className="p-1 hover:text-red-600"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* Contact Tab */}
                {activeTab === 'contact' && (
                    <div className="space-y-4 rounded-lg border bg-white p-6 dark:bg-gray-800">
                        <h2 className="mb-4 text-lg font-semibold">
                            Contact & Branding
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Company Name
                                </label>
                                <Input
                                    value={contact.company_name}
                                    onChange={(e) =>
                                        setContact({
                                            ...contact,
                                            company_name: e.target.value,
                                        })
                                    }
                                    className="sys-control-input"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Email
                                </label>
                                <Input
                                    type="email"
                                    value={contact.email}
                                    onChange={(e) =>
                                        setContact({
                                            ...contact,
                                            email: e.target.value,
                                        })
                                    }
                                    className="sys-control-input"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Phone
                                </label>
                                <Input
                                    value={contact.phone}
                                    onChange={(e) =>
                                        setContact({
                                            ...contact,
                                            phone: e.target.value,
                                        })
                                    }
                                    className="sys-control-input"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    WhatsApp
                                </label>
                                <Input
                                    value={contact.whatsapp}
                                    onChange={(e) =>
                                        setContact({
                                            ...contact,
                                            whatsapp: e.target.value,
                                        })
                                    }
                                    className="sys-control-input"
                                />
                            </div>
                            <div className="col-span-2">
                                <label className="mb-1 block text-sm font-medium">
                                    Address
                                </label>
                                <Input.TextArea
                                    value={contact.address}
                                    onChange={(value) =>
                                        setContact({
                                            ...contact,
                                            address: value,
                                        })
                                    }
                                    className="sys-control-textarea"
                                    rows={2}
                                />
                            </div>
                            <div className="col-span-2">
                                <label className="mb-1 block text-sm font-medium">
                                    Business Hours
                                </label>
                                <Input.TextArea
                                    value={contact.business_hours}
                                    onChange={(value) =>
                                        setContact({
                                            ...contact,
                                            business_hours: value,
                                        })
                                    }
                                    className="sys-control-textarea"
                                    rows={2}
                                    placeholder="e.g., Mon-Fri: 9AM-6PM"
                                />
                            </div>
                        </div>
                        <button
                            onClick={saveContact}
                            className="rounded bg-purple-600 px-6 py-2 text-white hover:bg-purple-700"
                        >
                            Save Contact Details
                        </button>
                    </div>
                )}

                {/* Promotions Tab */}
                {activeTab === 'promotions' && (
                    <div className="space-y-4 rounded-lg border bg-white p-6 dark:bg-gray-800">
                        <h2 className="mb-4 text-lg font-semibold">
                            Seasonal Offer Configuration
                        </h2>
                        <div className="mb-4 flex items-center gap-3">
                            <Switch
                                checked={seasonalOffer.enabled}
                                onChange={(checked) =>
                                    setSeasonalOffer({
                                        ...seasonalOffer,
                                        enabled: checked,
                                    })
                                }
                            />
                            <label className="text-sm font-medium">
                                Enable Seasonal Offer
                            </label>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Title
                                </label>
                                <Input
                                    value={seasonalOffer.title}
                                    onChange={(e) =>
                                        setSeasonalOffer({
                                            ...seasonalOffer,
                                            title: e.target.value,
                                        })
                                    }
                                    className="sys-control-input"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Discount Percentage
                                </label>
                                <InputNumber
                                    value={seasonalOffer.discount_percent}
                                    onChange={(value) =>
                                        setSeasonalOffer({
                                            ...seasonalOffer,
                                            discount_percent: value ?? 0,
                                        })
                                    }
                                    className="sys-control-input-number"
                                    min={0}
                                    max={100}
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Badge Text
                                </label>
                                <Input
                                    value={seasonalOffer.badge_text}
                                    onChange={(e) =>
                                        setSeasonalOffer({
                                            ...seasonalOffer,
                                            badge_text: e.target.value,
                                        })
                                    }
                                    className="sys-control-input"
                                    placeholder="e.g., SALE, HOLIDAY"
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-sm font-medium">
                                    Valid Until
                                </label>
                                <DatePicker
                                    value={seasonalOffer.valid_until ? dayjs(seasonalOffer.valid_until) : null}
                                    onChange={(date) =>
                                        setSeasonalOffer({
                                            ...seasonalOffer,
                                            valid_until: date ? date.format('YYYY-MM-DD') : '',
                                        })
                                    }
                                    className="sys-control-date-picker"
                                />
                            </div>
                            <div className="col-span-2">
                                <label className="mb-1 block text-sm font-medium">
                                    Description
                                </label>
                                <Input.TextArea
                                    value={seasonalOffer.description}
                                    onChange={(value) =>
                                        setSeasonalOffer({
                                            ...seasonalOffer,
                                            description: value,
                                        })
                                    }
                                    className="sys-control-textarea"
                                    rows={2}
                                />
                            </div>
                            <div className="col-span-2 space-y-2">
                                <div className="flex items-center gap-3">
                                    <Switch
                                        checked={seasonalOffer.show_on_landing}
                                        onChange={(checked) =>
                                            setSeasonalOffer({
                                                ...seasonalOffer,
                                                show_on_landing: checked,
                                            })
                                        }
                                    />
                                    <label className="text-sm">
                                        Show on Landing Page
                                    </label>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Switch
                                        checked={seasonalOffer.show_on_pricing}
                                        onChange={(checked) =>
                                            setSeasonalOffer({
                                                ...seasonalOffer,
                                                show_on_pricing: checked,
                                            })
                                        }
                                    />
                                    <label className="text-sm">
                                        Show on Pricing Page
                                    </label>
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={savePromotions}
                            className="rounded bg-purple-600 px-6 py-2 text-white hover:bg-purple-700"
                        >
                            Save Promotions
                        </button>
                    </div>
                )}

                {/* Storage Tab */}
                {activeTab === 'storage' && (
                    <div className="space-y-6">
                        {/* Storage Settings Header */}
                        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                            <h2 className="font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                                <HardDrive className="w-5 h-5" />
                                Storage Configurations
                            </h2>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                Manage cloud storage providers for file uploads, product images, and media assets
                            </p>
                        </div>

                        {/* Storage Settings Table */}
                        <div className="bg-white dark:bg-gray-800 rounded-md shadow-sm border border-gray-200 dark:border-gray-700">
                            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                                <h3 className="font-semibold text-gray-900 dark:text-white">Storage Providers</h3>
                                <Button
                                    type="primary"
                                    icon={<Plus className="w-4 h-4" />}
                                    onClick={openAddStorage}
                                >
                                    Add Storage
                                </Button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                    <thead className="bg-gray-50 dark:bg-gray-900">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                                Driver
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                                Status
                                            </th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                                Configuration
                                            </th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                        {storageSettings.length === 0 ? (
                                            <tr>
                                                <td colSpan={4} className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                                                    No storage configurations found. Add your first storage provider.
                                                </td>
                                            </tr>
                                        ) : (
                                            storageSettings.map((setting: any) => (
                                                <tr key={setting.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="flex items-center gap-3">
                                                            {setting.driver === 'local' && <Database className="w-5 h-5 text-gray-500" />}
                                                            {setting.driver === 'cloudinary' && <Cloud className="w-5 h-5 text-blue-500" />}
                                                            {setting.driver === 's3' && <HardDrive className="w-5 h-5 text-orange-500" />}
                                                            <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                                                                {setting.driver}
                                                            </span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap">
                                                        <div className="flex items-center gap-2">
                                                            {setting.is_active && (
                                                                <AntTag color="green" className="text-xs">Active</AntTag>
                                                            )}
                                                            {setting.is_default && (
                                                                <AntTag color="blue" className="text-xs">Default</AntTag>
                                                            )}
                                                            {!setting.is_active && (
                                                                <AntTag color="default" className="text-xs">Inactive</AntTag>
                                                            )}
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                                                        {setting.driver === 'local' && 'Local server storage'}
                                                        {setting.driver === 'cloudinary' && `Cloud: ${setting.config?.cloud_name || 'N/A'}`}
                                                        {setting.driver === 's3' && `Bucket: ${setting.config?.bucket || 'N/A'}`}
                                                    </td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                        <div className="flex justify-end gap-2">
                                                            <Tooltip title="Test Connection">
                                                                <Button
                                                                    size="small"
                                                                    icon={<TestTube className="w-3 h-3" />}
                                                                    onClick={() => testStorageConnection(setting.id)}
                                                                />
                                                            </Tooltip>
                                                            <Tooltip title="Set as Default">
                                                                <Button
                                                                    size="small"
                                                                    icon={<CheckCircle className="w-3 h-3" />}
                                                                    disabled={setting.is_default}
                                                                    onClick={() => setDefaultStorage(setting.id)}
                                                                />
                                                            </Tooltip>
                                                            <Tooltip title="Edit">
                                                                <Button
                                                                    size="small"
                                                                    onClick={() => openEditStorage(setting)}
                                                                >
                                                                    Edit
                                                                </Button>
                                                            </Tooltip>
                                                            <Tooltip title="Delete">
                                                                <Button
                                                                    size="small"
                                                                    danger
                                                                    onClick={() => {
                                                                        deleteStorage(setting.id);
                                                                    }}
                                                                >
                                                                    Delete
                                                                </Button>
                                                            </Tooltip>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Storage Info Cards */}
                        <div className="grid gap-4 md:grid-cols-3">
                            <Card className="border-l-4 border-l-gray-500">
                                <div className="flex items-center gap-3">
                                    <Database className="w-8 h-8 text-gray-500" />
                                    <div>
                                        <h4 className="font-semibold text-gray-900 dark:text-white">Local Storage</h4>
                                        <p className="text-xs text-gray-500">Files stored on server</p>
                                    </div>
                                </div>
                            </Card>
                            <Card className="border-l-4 border-l-blue-500">
                                <div className="flex items-center gap-3">
                                    <Cloud className="w-8 h-8 text-blue-500" />
                                    <div>
                                        <h4 className="font-semibold text-gray-900 dark:text-white">Cloudinary</h4>
                                        <p className="text-xs text-gray-500">Cloud media management</p>
                                    </div>
                                </div>
                            </Card>
                            <Card className="border-l-4 border-l-orange-500">
                                <div className="flex items-center gap-3">
                                    <HardDrive className="w-8 h-8 text-orange-500" />
                                    <div>
                                        <h4 className="font-semibold text-gray-900 dark:text-white">AWS S3</h4>
                                        <p className="text-xs text-gray-500">Amazon cloud storage</p>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                )}

                {/* Storage Configuration Modal */}
                <Modal
                    title={editingStorage ? 'Edit Storage Configuration' : 'Add Storage Configuration'}
                    open={showStorageModal}
                    onCancel={() => setShowStorageModal(false)}
                    onOk={saveStorage}
                    width={700}
                >
                    <Form layout="vertical" className="space-y-4">
                        <Form.Item label="Storage Driver" required>
                            <Select
                                value={storageForm.driver}
                                onChange={(value) => setStorageForm({ ...storageForm, driver: value, config: {} })}
                                options={[
                                    { value: 'local', label: 'Local Server Storage', icon: <Database className="w-4 h-4" /> },
                                    { value: 'cloudinary', label: 'Cloudinary', icon: <Cloud className="w-4 h-4" /> },
                                    { value: 's3', label: 'AWS S3', icon: <HardDrive className="w-4 h-4" /> },
                                ]}
                                className="sys-control-select"
                            />
                        </Form.Item>

                        {storageForm.driver === 'local' && (
                            <>
                                <Form.Item label="Root Directory">
                                    <Input
                                        value={storageForm.config.root || ''}
                                        onChange={(e) => setStorageForm({ 
                                            ...storageForm, 
                                            config: { ...storageForm.config, root: e.target.value } 
                                        })}
                                        placeholder="storage/app/public"
                                        className="sys-control-input"
                                    />
                                </Form.Item>
                                <Form.Item label="Public URL">
                                    <Input
                                        value={storageForm.config.url || ''}
                                        onChange={(e) => setStorageForm({ 
                                            ...storageForm, 
                                            config: { ...storageForm.config, url: e.target.value } 
                                        })}
                                        placeholder="https://yourdomain.com/storage"
                                        className="sys-control-input"
                                    />
                                </Form.Item>
                            </>
                        )}

                        {storageForm.driver === 'cloudinary' && (
                            <>
                                <Form.Item label="Cloud Name" required>
                                    <Input
                                        value={storageForm.config.cloud_name || ''}
                                        onChange={(e) => setStorageForm({ 
                                            ...storageForm, 
                                            config: { ...storageForm.config, cloud_name: e.target.value } 
                                        })}
                                        placeholder="Your Cloudinary cloud name"
                                        className="sys-control-input"
                                    />
                                </Form.Item>
                                <Form.Item label="API Key" required>
                                    <Input
                                        value={storageForm.config.api_key || ''}
                                        onChange={(e) => setStorageForm({ 
                                            ...storageForm, 
                                            config: { ...storageForm.config, api_key: e.target.value } 
                                        })}
                                        placeholder="Your Cloudinary API key"
                                        className="sys-control-input"
                                    />
                                </Form.Item>
                                <Form.Item label="API Secret" required>
                                    <Input.Password
                                        value={storageForm.config.api_secret || ''}
                                        onChange={(e) => setStorageForm({ 
                                            ...storageForm, 
                                            config: { ...storageForm.config, api_secret: e.target.value } 
                                        })}
                                        placeholder="Your Cloudinary API secret"
                                        className="sys-control-input"
                                    />
                                </Form.Item>
                            </>
                        )}

                        {storageForm.driver === 's3' && (
                            <>
                                <Form.Item label="Access Key" required>
                                    <Input
                                        value={storageForm.config.key || ''}
                                        onChange={(e) => setStorageForm({ 
                                            ...storageForm, 
                                            config: { ...storageForm.config, key: e.target.value } 
                                        })}
                                        placeholder="AWS access key"
                                        className="sys-control-input"
                                    />
                                </Form.Item>
                                <Form.Item label="Secret Key" required>
                                    <Input.Password
                                        value={storageForm.config.secret || ''}
                                        onChange={(e) => setStorageForm({ 
                                            ...storageForm, 
                                            config: { ...storageForm.config, secret: e.target.value } 
                                        })}
                                        placeholder="AWS secret key"
                                        className="sys-control-input"
                                    />
                                </Form.Item>
                                <Form.Item label="Region">
                                    <Input
                                        value={storageForm.config.region || 'us-east-1'}
                                        onChange={(e) => setStorageForm({ 
                                            ...storageForm, 
                                            config: { ...storageForm.config, region: e.target.value } 
                                        })}
                                        placeholder="us-east-1"
                                        className="sys-control-input"
                                    />
                                </Form.Item>
                                <Form.Item label="Bucket Name" required>
                                    <Input
                                        value={storageForm.config.bucket || ''}
                                        onChange={(e) => setStorageForm({ 
                                            ...storageForm, 
                                            config: { ...storageForm.config, bucket: e.target.value } 
                                        })}
                                        placeholder="your-bucket-name"
                                        className="sys-control-input"
                                    />
                                </Form.Item>
                                <Form.Item label="Endpoint (Optional)">
                                    <Input
                                        value={storageForm.config.endpoint || ''}
                                        onChange={(e) => setStorageForm({ 
                                            ...storageForm, 
                                            config: { ...storageForm.config, endpoint: e.target.value } 
                                        })}
                                        placeholder="https://s3.region.amazonaws.com"
                                        className="sys-control-input"
                                    />
                                </Form.Item>
                            </>
                        )}

                        <Form.Item label="Status">
                            <Switch
                                checked={storageForm.is_active}
                                onChange={(checked) => setStorageForm({ ...storageForm, is_active: checked })}
                                checkedChildren="Active"
                                unCheckedChildren="Inactive"
                            />
                        </Form.Item>

                        <Form.Item label="Default Storage">
                            <Switch
                                checked={storageForm.is_default}
                                onChange={(checked) => setStorageForm({ ...storageForm, is_default: checked })}
                                checkedChildren="Yes"
                                unCheckedChildren="No"
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                Only one storage can be set as default. Setting this will unset others.
                            </p>
                        </Form.Item>
                    </Form>
                </Modal>
            </div>
        </AdminLayout>
    );
}
