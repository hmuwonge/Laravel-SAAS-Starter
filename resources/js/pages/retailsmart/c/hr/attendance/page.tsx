'use client'

import { useState, useEffect } from 'react';
import { Head } from '@inertiajs/react';
import AttendanceDashboard from '@/components/hr/attendance/AttendanceDashboard';
import AttendanceList from '@/components/hr/attendance/AttendanceList';
import ShiftScheduleManager from '@/components/hr/attendance/ShiftScheduleManager';
import AttendanceSettings from '@/components/hr/attendance/AttendanceSettings';

type TabType = 'dashboard' | 'logs' | 'shifts' | 'settings';

export default function AttendancePage() {
    const [activeTab, setActiveTab] = useState<TabType>('dashboard');
    const [attendanceEnabled, setAttendanceEnabled] = useState<boolean>(true);

    useEffect(() => {
        // Check if attendance feature is enabled for this tenant
        const checkAttendanceEnabled = async () => {
            try {
                const response = await fetch('/api/attendance/settings', {
                    headers: {
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest',
                    },
                });
                const data = await response.json();
                if (data.success) {
                    setAttendanceEnabled(data.data.attendance_enabled === 'true');
                }
            } catch (error) {
                console.error('Error checking attendance settings:', error);
            }
        };

        checkAttendanceEnabled();
    }, []);

    const tabs = [
        { id: 'dashboard' as TabType, label: 'Dashboard', icon: '📊' },
        { id: 'logs' as TabType, label: 'Attendance Logs', icon: '📋' },
        { id: 'shifts' as TabType, label: 'Shift Schedules', icon: '🕐' },
        { id: 'settings' as TabType, label: 'Settings', icon: '⚙️' },
    ];

    const renderContent = () => {
        if (!attendanceEnabled && activeTab !== 'settings') {
            return (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 text-center">
                    <h3 className="text-lg font-semibold text-yellow-800 mb-2">
                        Attendance Feature Disabled
                    </h3>
                    <p className="text-yellow-700 mb-4">
                        The attendance tracking feature is currently disabled for your organization.
                    </p>
                    <button
                        onClick={() => setActiveTab('settings')}
                        className="btn-primary"
                    >
                        Go to Settings to Enable
                    </button>
                </div>
            );
        }

        switch (activeTab) {
            case 'dashboard':
                return <AttendanceDashboard />;
            case 'logs':
                return <AttendanceList />;
            case 'shifts':
                return <ShiftScheduleManager />;
            case 'settings':
                return <AttendanceSettings onEnabledChange={setAttendanceEnabled} />;
            default:
                return <AttendanceDashboard />;
        }
    };

    return (
        <>
            <Head title="Attendance & Time Tracking" />
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-900">Attendance & Time Tracking</h1>
                </div>

                {/* Tab Navigation */}
                <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                    <div className="border-b border-gray-200">
                        <nav className="-mb-px flex space-x-8 px-6 pt-4" aria-label="Tabs">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`
                                        flex items-center px-3 py-4 font-medium text-sm border-b-2 transition-colors
                                        ${
                                            activeTab === tab.id
                                                ? 'border-indigo-500 text-indigo-600'
                                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        }
                                    `}
                                >
                                    <span className="mr-2">{tab.icon}</span>
                                    {tab.label}
                                </button>
                            ))}
                        </nav>
                    </div>
                    {/* Tab Content */}
                    <div className="p-6">
                        {renderContent()}
                    </div>
                </div>
            </div>
        </>
    );
}
