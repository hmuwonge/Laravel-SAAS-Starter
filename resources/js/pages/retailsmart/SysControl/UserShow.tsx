import { Link } from '@inertiajs/react'
import { ArrowLeft, Mail, Phone, Building2, Calendar, Activity } from 'lucide-react'
import AdminLayout from '@/components/AdminLayout'

interface Props {
  user: any
}

export default function UserShow({ user }: Props) {
  return (
    <AdminLayout title={`User: ${user.full_name}`} currentPage="users">
      <div className="space-y-6">
        <Link href="/admin/users" className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
          <ArrowLeft className="w-4 h-4" />
          Back to Users
        </Link>

        {/* User Info */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {user.full_name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">{user.full_name}</h2>
              <p className="text-gray-500">{user.email}</p>
              <div className="flex gap-2 mt-2">
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${user.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {user.is_active ? 'Active' : 'Inactive'}
                </span>
                {user.is_super_admin && (
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-700">
                    Super Admin
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Mail className="w-5 h-5" />
              Contact Information
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">{user.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="font-medium">{user.phone || 'Not provided'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email Verified</p>
                <p className="font-medium">{user.email_verified_at ? new Date(user.email_verified_at).toLocaleDateString() : 'No'}</p>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Activity className="w-5 h-5" />
              Account Activity
            </h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-gray-500">Registered</p>
                <p className="font-medium flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {new Date(user.created_at).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Last Login</p>
                <p className="font-medium">{user.last_login_at ? new Date(user.last_login_at).toLocaleString() : 'Never'}</p>
              </div>
              {user.deactivation_reason && (
                <div>
                  <p className="text-sm text-gray-500">Deactivation Reason</p>
                  <p className="font-medium text-red-600">{user.deactivation_reason}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tenants */}
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Building2 className="w-5 h-5" />
            Tenants ({user.tenants?.length || 0})
          </h3>
          {user.tenants && user.tenants.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {user.tenants.map((tenant: any) => (
                <div key={tenant.id} className="p-4 border rounded">
                  <p className="font-medium">{tenant.name}</p>
                  <p className="text-sm text-gray-500">{tenant.slug}</p>
                  <span className={`inline-block mt-2 px-2 py-1 text-xs rounded-full ${tenant.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                    {tenant.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No tenants associated with this user.</p>
          )}
        </div>
      </div>
    </AdminLayout>
  )
}
