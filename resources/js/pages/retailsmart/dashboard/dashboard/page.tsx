import { Link, usePage } from '@inertiajs/react'
import {
  DollarSign,
  TrendingUp,
  Users,
  AlertTriangle,
  ShoppingCart,
  Package,
  UserPlus,
  CheckCircle,
  Wrench,
  Calendar,
  Car,
  ArrowRight,
  FileText,
  Clock
} from 'lucide-react'
import { formatCurrencyShort } from '@/components/utils/currency'

interface DashboardStats {
  todaySales: number
  todayTransactions: number
  monthSales: number
  monthTransactions: number
  customerCount: number
  lowStockCount: number
}

interface Appointment {
  id: string
  time: string
  customerName: string | null
  serviceName: string | null
  status: string
}

interface PendingItems {
  todayAppointmentsCount: number
  draftWorkOrdersCount: number
  pendingEstimatesCount: number
  todayAppointmentsList: Appointment[]
}

interface RecentSale {
  id: string
  invoiceNo: string
  total: string
  createdAt: string
  customerName: string | null
}

interface RecentWorkOrder {
  id: string
  orderNo: string
  status: string
  total: string
  createdAt: string
  customerName: string | null
  vehicleInfo: string | null
}

interface Activity {
  recentSales: RecentSale[]
  recentWorkOrders: RecentWorkOrder[]
}

interface Props {
  stats: DashboardStats
  pending: PendingItems
  activity: Activity
  currencyCode: string
}

function Step({ number, text }: { number: number; text: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-700 text-xs font-bold flex-shrink-0">
        {number}
      </div>
      <p className="text-sm text-gray-600">{text}</p>
    </div>
  )
}

export default function DashboardPage({ stats, pending, activity, currencyCode }: Props) {
  const { auth } = usePage().props as any
  const user = auth?.user
  const tenantSlug = user?.tenantSlug || ''
  const isAutoService = user?.businessType === 'auto_service'

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-md p-6 text-white">
        <h1 className="text-2xl font-bold">Welcome back, {user?.name}!</h1>
        <p className="text-blue-100 mt-1">
          {user?.tenantName} - {user?.businessType?.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white p-5 rounded-md border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Today&apos;s Sales</p>
              <p className="text-2xl font-bold mt-1">{currencyCode} {formatCurrencyShort(stats.todaySales)}</p>
              <p className="text-xs text-gray-400 mt-1">{stats.todayTransactions} transaction{stats.todayTransactions !== 1 ? 's' : ''}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-md flex items-center justify-center">
              <DollarSign className="text-green-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-md border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">This Month</p>
              <p className="text-2xl font-bold mt-1">{currencyCode} {formatCurrencyShort(stats.monthSales)}</p>
              <p className="text-xs text-gray-400 mt-1">{stats.monthTransactions} transaction{stats.monthTransactions !== 1 ? 's' : ''}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-md flex items-center justify-center">
              <TrendingUp className="text-blue-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-md border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Customers</p>
              <p className="text-2xl font-bold mt-1">{stats.customerCount.toLocaleString()}</p>
              <p className="text-xs text-gray-400 mt-1">Total customers</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-md flex items-center justify-center">
              <Users className="text-purple-600" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-md border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Low Stock Items</p>
              <p className={`text-2xl font-bold mt-1 ${stats.lowStockCount > 0 ? 'text-orange-600' : ''}`}>{stats.lowStockCount}</p>
              <p className="text-xs text-gray-400 mt-1">Need restocking</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-md flex items-center justify-center">
              <AlertTriangle className="text-orange-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      {/* X2: Pending Items Widgets (for auto_service) */}
      {isAutoService && (pending.todayAppointmentsCount > 0 || pending.draftWorkOrdersCount > 0 || pending.pendingEstimatesCount > 0) && (
        <div className="grid gap-4 md:grid-cols-3">
          {/* Today's Appointments */}
          <Link
            href={tenantSlug ? `/c/${tenantSlug}/appointments` : '/appointments'}
            className={`bg-white p-5 rounded-md border shadow-sm hover:shadow-md transition-shadow ${pending.todayAppointmentsCount > 0 ? 'border-l-4 border-l-blue-500' : ''}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Today&apos;s Appointments</p>
                <p className={`text-2xl font-bold mt-1 ${pending.todayAppointmentsCount > 0 ? 'text-blue-600' : ''}`}>
                  {pending.todayAppointmentsCount}
                </p>
                <p className="text-xs text-gray-400 mt-1">scheduled for today</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-md flex items-center justify-center">
                <Calendar className="text-blue-600" size={24} />
              </div>
            </div>
          </Link>

          {/* Draft Work Orders */}
          <Link
            href={tenantSlug ? `/c/${tenantSlug}/work-orders?status=draft` : '/work-orders?status=draft'}
            className={`bg-white p-5 rounded-md border shadow-sm hover:shadow-md transition-shadow ${pending.draftWorkOrdersCount > 0 ? 'border-l-4 border-l-yellow-500' : ''}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Draft Work Orders</p>
                <p className={`text-2xl font-bold mt-1 ${pending.draftWorkOrdersCount > 0 ? 'text-yellow-600' : ''}`}>
                  {pending.draftWorkOrdersCount}
                </p>
                <p className="text-xs text-gray-400 mt-1">awaiting completion</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-md flex items-center justify-center">
                <Clock className="text-yellow-600" size={24} />
              </div>
            </div>
          </Link>

          {/* Pending Estimates */}
          <Link
            href={tenantSlug ? `/c/${tenantSlug}/insurance-estimates?status=awaiting_review` : '/insurance-estimates?status=awaiting_review'}
            className={`bg-white p-5 rounded-md border shadow-sm hover:shadow-md transition-shadow ${pending.pendingEstimatesCount > 0 ? 'border-l-4 border-l-purple-500' : ''}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Pending Estimates</p>
                <p className={`text-2xl font-bold mt-1 ${pending.pendingEstimatesCount > 0 ? 'text-purple-600' : ''}`}>
                  {pending.pendingEstimatesCount}
                </p>
                <p className="text-xs text-gray-400 mt-1">awaiting review</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-md flex items-center justify-center">
                <FileText className="text-purple-600" size={24} />
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* X2: Today's Appointments List */}
      {isAutoService && pending.todayAppointmentsList.length > 0 && (
        <div className="bg-white p-6 rounded-md border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <Calendar size={20} className="text-blue-600" />
              Today&apos;s Appointments
            </h2>
            <Link href={tenantSlug ? `/c/${tenantSlug}/appointments` : '/appointments'} className="text-sm text-blue-600 hover:underline">View all</Link>
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {pending.todayAppointmentsList.map((apt) => (
              <div
                key={apt.id}
                className="p-3 rounded border bg-gray-50 flex items-center gap-3"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                  apt.status === 'arrived' ? 'bg-yellow-100 text-yellow-700' :
                  apt.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {apt.time.slice(0, 5)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{apt.customerName || 'Walk-in'}</p>
                  <p className="text-xs text-gray-500 truncate">{apt.serviceName || 'No service specified'}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  apt.status === 'arrived' ? 'bg-yellow-100 text-yellow-700' :
                  apt.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {apt.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick Actions and Getting Started */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-md border shadow-sm">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <ArrowRight size={20} className="text-blue-600" />
            Quick Actions
          </h2>
          <div className="grid gap-3">
            <Link
              href={tenantSlug ? `/c/${tenantSlug}/pos` : '/pos'}
              className="flex items-center gap-3 p-4 rounded-md bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium hover:from-blue-700 hover:to-blue-800 transition-all shadow-sm hover:shadow-md"
            >
              <ShoppingCart size={20} />
              <span>Open Point of Sale</span>
            </Link>

            {isAutoService && (
              <>
                <Link
                  href={tenantSlug ? `/c/${tenantSlug}/work-orders` : '/work-orders'}
                  className="flex items-center gap-3 p-4 rounded-md border-2 border-green-200 bg-green-50 text-green-700 font-medium hover:bg-green-100 transition-colors"
                >
                  <Wrench size={20} />
                  <span>Work Orders</span>
                </Link>
                <Link
                  href={tenantSlug ? `/c/${tenantSlug}/appointments` : '/appointments'}
                  className="flex items-center gap-3 p-4 rounded-md border hover:bg-gray-50 transition-colors"
                >
                  <Calendar size={20} className="text-gray-500" />
                  <span>Appointments</span>
                </Link>
                <Link
                  href={tenantSlug ? `/c/${tenantSlug}/vehicles` : '/vehicles'}
                  className="flex items-center gap-3 p-4 rounded-md border hover:bg-gray-50 transition-colors"
                >
                  <Car size={20} className="text-gray-500" />
                  <span>Vehicles</span>
                </Link>
              </>
            )}

            {!isAutoService && (
              <>
                <Link
                  href={tenantSlug ? `/c/${tenantSlug}/items` : '/items'}
                  className="flex items-center gap-3 p-4 rounded-md border hover:bg-gray-50 transition-colors"
                >
                  <Package size={20} className="text-gray-500" />
                  <span>Manage Items</span>
                </Link>
                <Link
                  href={tenantSlug ? `/c/${tenantSlug}/customers` : '/customers'}
                  className="flex items-center gap-3 p-4 rounded-md border hover:bg-gray-50 transition-colors"
                >
                  <UserPlus size={20} className="text-gray-500" />
                  <span>Manage Customers</span>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Getting Started */}
        <div className="bg-white p-6 rounded-md border shadow-sm">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <CheckCircle size={20} className="text-green-600" />
            Getting Started
          </h2>
          <div className="space-y-4">
            {isAutoService ? (
              <>
                <Step number={1} text="Add service types for your workshop" />
                <Step number={2} text="Add parts and inventory items" />
                <Step number={3} text="Register customers and their vehicles" />
                <Step number={4} text="Create work orders and start servicing!" />
              </>
            ) : (
              <>
                <Step number={1} text="Add categories to organize your products" />
                <Step number={2} text="Add your products with prices and stock" />
                <Step number={3} text="Register your customers (optional)" />
                <Step number={4} text="Start making sales with the POS!" />
              </>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Recent Sales */}
        <div className="bg-white p-6 rounded-md border shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <ShoppingCart size={20} className="text-blue-600" />
              Recent Sales
            </h2>
            <Link href={tenantSlug ? `/c/${tenantSlug}/sales` : '/sales'} className="text-sm text-blue-600 hover:underline">View all</Link>
          </div>
          {activity.recentSales.length === 0 ? (
            <div className="text-center py-6 text-gray-500">
              <ShoppingCart size={32} className="mx-auto mb-2 text-gray-300" />
              <p className="text-sm">No sales yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {activity.recentSales.map((sale) => (
                <Link
                  key={sale.id}
                  href={tenantSlug ? `/c/${tenantSlug}/sales?search=${encodeURIComponent(sale.invoiceNo)}` : `/sales?search=${encodeURIComponent(sale.invoiceNo)}`}
                  className="flex items-center justify-between p-3 rounded hover:bg-gray-50 transition-colors border"
                >
                  <div>
                    <p className="font-medium text-sm">{sale.invoiceNo}</p>
                    <p className="text-xs text-gray-500">
                      {sale.customerName || 'Walk-in'} • {new Date(sale.createdAt).toLocaleDateString()}{' '}
                      {new Date(sale.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  <span className="font-semibold text-green-600">
                    {currencyCode} {parseFloat(sale.total).toFixed(2)}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Recent Work Orders (for auto_service) or Low Stock Items */}
        {isAutoService ? (
          <div className="bg-white p-6 rounded-md border shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Wrench size={20} className="text-green-600" />
                Recent Work Orders
              </h2>
              <Link href={tenantSlug ? `/c/${tenantSlug}/work-orders` : '/work-orders'} className="text-sm text-blue-600 hover:underline">View all</Link>
            </div>
            {activity.recentWorkOrders.length === 0 ? (
              <div className="text-center py-6 text-gray-500">
                <Wrench size={32} className="mx-auto mb-2 text-gray-300" />
                <p className="text-sm">No work orders yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {activity.recentWorkOrders.map((wo) => (
                  <Link
                    key={wo.id}
                    href={tenantSlug ? `/c/${tenantSlug}/work-orders/${wo.id}` : `/work-orders/${wo.id}`}
                    className="flex items-center justify-between p-3 rounded hover:bg-gray-50 transition-colors border"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-sm">{wo.orderNo}</p>
                        <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                          wo.status === 'completed' || wo.status === 'invoiced' ? 'bg-green-100 text-green-800' :
                          wo.status === 'in_progress' ? 'bg-purple-100 text-purple-800' :
                          wo.status === 'cancelled' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {wo.status.replace('_', ' ')}
                        </span>
                      </div>
                      {wo.vehicleInfo && (
                        <p className="text-xs text-gray-500">{wo.vehicleInfo}</p>
                      )}
                      <p className="text-xs text-gray-400">
                        {new Date(wo.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="font-semibold text-green-600">
                      {currencyCode} {parseFloat(wo.total || '0').toFixed(2)}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white p-6 rounded-md border shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <AlertTriangle size={20} className="text-orange-600" />
                Low Stock Items
              </h2>
              <Link href={tenantSlug ? `/c/${tenantSlug}/items?low_stock=true` : '/items?low_stock=true'} className="text-sm text-blue-600 hover:underline">View all</Link>
            </div>
            {stats.lowStockCount === 0 ? (
              <div className="text-center py-6 text-gray-500">
                <CheckCircle size={32} className="mx-auto mb-2 text-green-300" />
                <p className="text-sm">All items well stocked</p>
              </div>
            ) : (
              <div className="text-center py-6">
                <AlertTriangle size={32} className="mx-auto mb-2 text-orange-300" />
                <p className="text-lg font-semibold text-orange-600">{stats.lowStockCount} items</p>
                <p className="text-sm text-gray-500">need restocking</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
