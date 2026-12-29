export type RegistrationMode = 'Open' | 'ApprovalRequired' | 'Closed'
export type RegistrationRequestStatus = 'Pending' | 'Approved' | 'Rejected'
export type ClaimType = 'Travel' | 'General'
export type ClaimStatus = 'Draft' | 'Submitted' | 'Approved' | 'Rejected' | 'Cancelled'
export type PayoutStatus = 'NotApplicable' | 'Pending' | 'Paid'
export type PayrollPeriodStatus = 'Draft' | 'ReadyForPayout' | 'Completed' | 'Cancelled'
export type ArchiveState = 'all' | 'archived' | 'unarchived'
export type MealAllowanceStatus = 'Draft' | 'PendingTravelReview' | 'PendingReview' | 'Approved' | 'Rejected' | 'Cancelled'
export type ExpenseCategory = 'DepartureTransport' | 'ReturnTransport' | 'Lodging' | 'OfficeSupplies' | 'HardwarePurchase' | 'ThirdPartySoftwareTesting' | 'Meal' | 'Other' | 'Unspecified'

export type Session = {
  token: string
  user: { id: string; displayName: string; phoneNumber: string; profileIncomplete: boolean }
  roles: string[]
  profileIncomplete: boolean
}

export type UserProfile = { personalName?: string | null; bankCardNumber?: string | null; profileIncomplete: boolean }

export type PagedResult<T> = { items: T[]; page: number; pageSize: number; total: number }

export type PayrollPeriodSummary = {
  id: string
  payrollMonth: string
  status: PayrollPeriodStatus
  employeeCount: number
  paidCount: number
  pendingCount: number
  grossTotal: number
  deductionTotal: number
  netTotal: number
  paidNetTotal: number
  pendingNetTotal: number
  concurrencyToken: string
  createdAt: string
  updatedAt: string
  lockedAt?: string | null
  completedAt?: string | null
  cancelledAt?: string | null
}

export type PayrollPayoutReceipt = {
  amount: number
  recipientName: string
  bankCardLastFour: string
  confirmedById: string
  confirmedByDisplayName?: string | null
  confirmedAt: string
  note?: string | null
}

export type PayrollEntry = {
  projectId: string | null
  projectName: string | null
  projectCode: string | null
  id: string
  userId: string
  employeeDisplayNameSnapshot: string
  employeePersonalNameSnapshot?: string | null
  bankCardLastFourSnapshot?: string | null
  baseSalary: number
  performanceSalary: number
  bonus: number
  allowance: number
  otherIncrease: number
  socialSecurityDeduction: number
  housingFundDeduction: number
  individualIncomeTax: number
  otherDeduction: number
  grossPay: number
  totalDeductions: number
  netPay: number
  note?: string | null
  payoutStatus: PayoutStatus
  paidAt?: string | null
  concurrencyToken: string
  payoutRecord?: PayrollPayoutReceipt | null
}

export type PayrollPeriodDetail = { period: PayrollPeriodSummary; entries: PayrollEntry[] }

export type PayrollCandidate = {
  id: string
  displayName: string
  personalName?: string | null
  phoneNumber: string
  isActive: boolean
  personalNameReady: boolean
  bankCardReady: boolean
}

export type PayrollEntryInput = Pick<PayrollEntry,
  'id' | 'projectId' | 'baseSalary' | 'performanceSalary' | 'bonus' | 'allowance' | 'otherIncrease' |
  'socialSecurityDeduction' | 'housingFundDeduction' | 'individualIncomeTax' | 'otherDeduction' | 'note'> & {
    entryConcurrencyToken: string
  }

export type MyPayroll = {
  id: string
  payrollMonth: string
  employeeName: string
  baseSalary: number
  performanceSalary: number
  bonus: number
  allowance: number
  otherIncrease: number
  socialSecurityDeduction: number
  housingFundDeduction: number
  individualIncomeTax: number
  otherDeduction: number
  grossPay: number
  totalDeductions: number
  netPay: number
  note?: string | null
  bankCardLastFour: string
  paidAt: string
}

export type Project = {
  id: string
  code: string
  name: string
  description?: string | null
  isActive: boolean
  createdAt?: string
  updatedAt?: string
  concurrencyToken: string
}

export type RegistrationRequest = {
  id: string
  displayName: string
  phoneNumber: string
  status: RegistrationRequestStatus
  createdAt: string
  reviewedAt?: string | null
  reviewedById?: string | null
  concurrencyToken: string
}

export type AdminUser = {
  id: string
  displayName: string
  phoneNumber: string
  personalName?: string | null
  bankCardNumber?: string | null
  isActive: boolean
  roles: string[]
}

export type PaymentProfile = { id: string; displayName: string; personalName?: string | null; bankCardNumber?: string | null }

export type ApplicantOption = {
  id: string
  displayName: string
  phoneNumber: string
}

export type ClaimListRow = {
  id: string
  claimNumber: string
  currentVersionId: string
  versionNumber: number
  type: ClaimType
  projectId: string
  projectCode: string
  projectName: string
  applicantId: string
  applicantName: string
  description: string
  totalAmount: number
  status: ClaimStatus
  payoutStatus: PayoutStatus
  mealAllowanceStatus?: MealAllowanceStatus | null
  mealAllowancePayoutStatus?: PayoutStatus | null
  mealAllowanceDays?: number | null
  mealAllowanceTotalAmount?: number | null
  mealAllowanceConcurrencyToken?: string | null
  archiveBatchId?: string | null
  archiveBatchName?: string | null
  concurrencyToken: string
  createdAt: string
  updatedAt: string
}

export type MealAllowanceListRow = {
  id: string
  claimId: string
  claimNumber: string
  currentVersionId: string
  versionNumber: number
  projectId: string
  projectCode: string
  projectName: string
  applicantId: string
  applicantName: string
  departureDate?: string | null
  returnDate?: string | null
  days: number
  dailyAmount?: number | null
  totalAmount?: number | null
  status: MealAllowanceStatus
  payoutStatus: PayoutStatus
  archiveBatchId?: string | null
  archiveBatchName?: string | null
  updatedAt: string
}

export type ExpenseItemDashboardRow = {
  id: string
  claimId: string
  claimNumber: string
  currentVersionId: string
  versionNumber: number
  projectId: string
  projectCode: string
  projectName: string
  applicantId: string
  applicantName: string
  category: ExpenseCategory
  amount?: number | null
  currency: string
  expenseDate?: string | null
  merchant?: string | null
  note?: string | null
  claimStatus: ClaimStatus
  archiveBatchId?: string | null
  archiveBatchName?: string | null
  updatedAt: string
}

export type DashboardGroupRow = { key: string | null; label: string; itemCount: number; totalAmount: number }

export type CostCategory = 'Payroll' | 'Reimbursement' | 'MealAllowance'
export type CostTotals = {
  payrollPaid: number; payrollPending: number; payrollTotal: number
  reimbursementPaid: number; reimbursementPending: number; reimbursementTotal: number
  mealAllowancePaid: number; mealAllowancePending: number; mealAllowanceTotal: number
  paidAmount: number; pendingAmount: number; totalAmount: number
}
export type CostDashboardOption = { id: string; name: string; description: string }
export type CostDashboardGroup = CostDashboardOption & { itemCount: number; totals: CostTotals }
export type CostDashboardItem = {
  id: string
  category: CostCategory
  userId: string
  userName: string
  userDisplayName: string
  projectId: string | null
  projectName: string | null
  projectCode: string | null
  sourceId: string
  claimNumber: string | null
  payrollMonth: string | null
  payoutStatus: 'Pending' | 'Paid'
  amount: number
}
export type CostDashboardResult = PagedResult<CostDashboardItem> & {
  summary: CostTotals
  groups: CostDashboardGroup[]
  payrollExcluded: boolean
}

export type ClaimArchiveBatchSummary = {
  id: string
  name: string
  submittedFrom: string
  submittedTo: string
  claimCount: number
  reimbursementAmount: number
  mealAllowanceCount: number
  mealAllowanceAmount: number
  createdById: string
  createdByName: string
  createdAt: string
  updatedAt: string
  concurrencyToken: string
}

export type ClaimArchivePreview = {
  submittedFrom: string
  submittedTo: string
  matchingClaimCount: number
  eligibleClaimCount: number
  blockedClaimCount: number
  reimbursementAmount: number
  mealAllowanceCount: number
  mealAllowanceAmount: number
  blockedReasons: Array<{ reason: string; count: number }>
}

export type Attachment = {
  id: string
  originalFileName: string
  contentType: string
  size: number
  purpose: AttachmentPurpose
  scanStatus: string
  bindingStatus?: string
}

export type AttachmentPurpose = 'Invoice' | 'PaymentRecord' | 'Contract'
export const attachmentLabels: Record<AttachmentPurpose, string> = { Invoice: '发票', PaymentRecord: '支付记录', Contract: '合同' }
export const attachmentPurposes = Object.keys(attachmentLabels) as AttachmentPurpose[]

export type ExpenseItem = {
  id: string
  clientKey: string
  category: ExpenseCategory
  amount?: number | null
  currency: string
  expenseDate?: string | null
  merchant?: string | null
  note?: string | null
  attachments: Attachment[]
}

export type ClaimVersion = {
  id: string
  versionNumber: number
  projectId: string
  project: { code: string; name: string }
  description: string
  totalAmount: number
  createdAt: string
  supersededAt?: string | null
  travelItinerary?: {
    departureLocation?: string | null
    destination?: string | null
    departureDate?: string | null
    returnDate?: string | null
  } | null
  mealAllowance?: {
    id: string
    departureDate?: string | null
    returnDate?: string | null
    days: number
    dailyAmount?: number | null
    totalAmount?: number | null
    status: MealAllowanceStatus
    payoutStatus: PayoutStatus
    concurrencyToken: string
    reviewedAt?: string | null
    reviewComment?: string | null
    approvalRecords: Array<{ fromStatus: MealAllowanceStatus; toStatus: MealAllowanceStatus; dailyAmount?: number | null; totalAmount?: number | null; actorId: string; actorDisplayName?: string | null; comment?: string | null; createdAt: string }>
    payoutRecord?: { amount: number; recipientName: string; bankCardLastFour: string; confirmedById: string; confirmedByDisplayName?: string | null; note?: string | null; confirmedAt: string } | null
  } | null
  expenseItems: ExpenseItem[]
}

export type WeeklyReport = {
  id: string
  authorId: string
  authorDisplayName: string
  authorPersonalName?: string | null
  projectId: string
  projectCode: string
  projectName: string
  weekStart: string
  completedWork: string
  nextWeekPlan: string
  issues?: string | null
  lastEditedById: string
  lastEditedByDisplayName: string
  createdAt: string
  updatedAt: string
  concurrencyToken: string
}

export type MeetingRecordProject = { id: string; code: string; name: string; isActive: boolean }

export type MeetingParticipant = {
  id: string
  name: string
  organization?: string | null
  title?: string | null
  phone?: string | null
  sortOrder: number
}

export type MeetingRecordItem = {
  id: string
  content: string
  status?: string | null
  dueDate?: string | null
  owner?: string | null
  sortOrder: number
}

export type MeetingRecordListRow = {
  id: string
  projectId: string
  projectCode: string
  projectName: string
  meetingDate: string
  location: string
  participantCount: number
  itemCount: number
  firstItemContent?: string | null
  createdById: string
  createdByDisplayName: string
  lastEditedById: string
  lastEditedByDisplayName: string
  createdAt: string
  updatedAt: string
  concurrencyToken: string
}

export type MeetingRecordDetail = {
  id: string
  projectId: string
  projectCode: string
  projectName: string
  projectIsActive: boolean
  meetingDate: string
  location: string
  participants: MeetingParticipant[]
  items: MeetingRecordItem[]
  createdById: string
  createdByDisplayName: string
  lastEditedById: string
  lastEditedByDisplayName: string
  createdAt: string
  updatedAt: string
  concurrencyToken: string
}

export type MeetingRecordPayload = {
  projectId: string
  meetingDate: string
  location: string
  participants: Array<{ name: string; organization?: string; title?: string; phone?: string }>
  items: Array<{ content: string; status?: string; dueDate?: string; owner?: string }>
}

export type ClaimVersionSummary = {
  id: string
  versionNumber: number
  projectId: string
  projectCode: string
  projectName: string
  description: string
  totalAmount: number
  createdAt: string
  supersededAt?: string | null
  isCurrent: boolean
}

export type ClaimDetail = {
  id: string
  claimNumber: string
  type: ClaimType
  status: ClaimStatus
  payoutStatus: PayoutStatus
  concurrencyToken: string
  currentVersionId: string
  currentVersion: ClaimVersion
  applicant: { applicantId: string; displayName: string; phoneNumber: string }
  createdAt: string
  updatedAt: string
  submittedAt?: string | null
  reviewedAt?: string | null
  cancelledAt?: string | null
  paidAt?: string | null
  archiveBatch?: { id: string; name: string; submittedFrom: string; submittedTo: string; createdAt: string } | null
  approvalRecords: Array<{
    claimVersionId: string
    versionNumber: number
    fromStatus: ClaimStatus
    toStatus: ClaimStatus
    actorId: string
    actorDisplayName?: string | null
    comment?: string | null
    createdAt: string
  }>
  payoutRecord?: {
    approvedVersionId: string
    amount: number
    confirmedById: string
    confirmedByDisplayName?: string | null
    note?: string | null
    confirmedAt: string
  } | null
}

export type ClaimDraftItem = {
  clientKey: string
  category: ExpenseCategory
  amount?: number | null
  expenseDate?: string | null
  merchant?: string | null
  note?: string | null
  attachmentIds: string[]
}

export type ClaimDraftPayload = {
  projectId: string
  description?: string | null
  travelItinerary?: {
    departureLocation?: string | null
    destination?: string | null
    departureDate?: string | null
    returnDate?: string | null
  } | null
  expenseItems: ClaimDraftItem[]
}

export type ApiProblem = {
  status?: number
  code?: string
  message?: string
  errors?: Record<string, string[]>
  traceId?: string
}

const baseUrl = import.meta.env.VITE_API_BASE_URL ?? '/api'
let token = ''
let unauthorizedHandler: (() => void) | undefined

function handleUnauthorized(status: number) {
  if (status !== 401 || !token) return
  token = ''
  unauthorizedHandler?.()
}

function queryString(values: Record<string, string | number | boolean | null | undefined>) {
  const params = new URLSearchParams()
  Object.entries(values).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') params.set(key, String(value))
  })
  const query = params.toString()
  return query ? `?${query}` : ''
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const isForm = init.body instanceof FormData
  const response = await fetch(`${baseUrl}${path}`, {
    ...init,
    headers: {
      ...(isForm ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers ?? {}),
    },
  })
  if (!response.ok) {
    const body = await response.json().catch(() => ({})) as ApiProblem
    handleUnauthorized(response.status)
    throw { ...body, status: response.status } satisfies ApiProblem
  }
  return response.status === 204 ? (undefined as T) : response.json() as Promise<T>
}

async function download(path: string) {
  const response = await fetch(`${baseUrl}${path}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} })
  if (!response.ok) {
    const body = await response.json().catch(() => ({})) as ApiProblem
    handleUnauthorized(response.status)
    throw { ...body, status: response.status } satisfies ApiProblem
  }
  const disposition = response.headers.get('content-disposition') ?? ''
  const encodedName = disposition.match(/filename\*=UTF-8''([^;]+)/i)?.[1]
  const quotedName = disposition.match(/filename="([^"]+)"/i)?.[1]
  return { blob: await response.blob(), fileName: encodedName ? decodeURIComponent(encodedName) : quotedName ?? 'export.zip' }
}

export const api = {
  setToken(value: string) { token = value },
  setUnauthorizedHandler(handler: () => void) { unauthorizedHandler = handler },
  getPublicSettings: () => request<{ registrationMode: RegistrationMode; initialAdministratorRegistration: boolean }>('/registration-settings'),
  login: (body: { phoneNumber: string; password: string }) => request<Session>('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  register: (body: { displayName: string; phoneNumber: string; password: string }) => request<{ message: string; registrationMode: RegistrationMode; registrationCompleted: boolean; initialAdministrator?: boolean }>('/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  listAvailableProjects: () => request<Project[]>('/projects/available'),
  listMyProjects: () => request<Project[]>('/projects/mine'),
  listClaims: (filters: { projectId?: string; status?: ClaimStatus; page?: number; pageSize?: number }) => request<PagedResult<ClaimListRow>>(`/claims${queryString(filters)}`),
  getClaim: (id: string) => request<ClaimDetail>(`/claims/${id}`),
  getClaimVersions: (id: string) => request<ClaimVersionSummary[]>(`/claims/${id}/versions`),
  getClaimVersion: (claimId: string, versionId: string) => request<ClaimVersion>(`/claims/${claimId}/versions/${versionId}`),
  createClaim: (type: ClaimType, body: ClaimDraftPayload) => request<ClaimDetail>('/claims', { method: 'POST', body: JSON.stringify({ type, ...body }) }),
  createClaimVersion: (id: string, body: ClaimDraftPayload & { expectedCurrentVersionId: string; concurrencyToken: string }) => request<ClaimDetail>(`/claims/${id}/versions`, { method: 'POST', body: JSON.stringify(body) }),
  submitClaim: (id: string, body: { expectedCurrentVersionId: string; concurrencyToken: string }) => request<ClaimDetail>(`/claims/${id}/submit`, { method: 'POST', body: JSON.stringify(body) }),
  cancelClaim: (id: string, body: { expectedCurrentVersionId: string; concurrencyToken: string }) => request<ClaimDetail>(`/claims/${id}/cancel`, { method: 'POST', body: JSON.stringify(body) }),
  uploadStagedAttachment: (file: File, purpose: AttachmentPurpose) => {
    const body = new FormData()
    body.append('file', file)
    return request<Attachment>(`/attachments/staged?purpose=${encodeURIComponent(purpose)}`, { method: 'POST', body })
  },
  attachmentDownloadUrl: (id: string) => `${baseUrl}/attachments/${id}/download`,
  async downloadAttachment(id: string) {
    const response = await fetch(`${baseUrl}/attachments/${id}/download`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
    if (!response.ok) {
      const body = await response.json().catch(() => ({})) as ApiProblem
      handleUnauthorized(response.status)
      throw { ...body, status: response.status } satisfies ApiProblem
    }
    const disposition = response.headers.get('content-disposition') ?? ''
    const encodedName = disposition.match(/filename\*=UTF-8''([^;]+)/i)?.[1]
    const quotedName = disposition.match(/filename="([^"]+)"/i)?.[1]
    return {
      blob: await response.blob(),
      fileName: encodedName ? decodeURIComponent(encodedName) : quotedName ?? 'attachment',
    }
  },
  changePassword: (body: { currentPassword: string; newPassword: string }) => request<{ message: string }>('/me/password', { method: 'PUT', body: JSON.stringify(body) }),
  getProfile: () => request<UserProfile>('/me/profile'),
  updateProfile: (body: { personalName: string; bankCardNumber: string }) => request<UserProfile>('/me/profile', { method: 'PUT', body: JSON.stringify(body) }),
  listMyPayroll: () => request<MyPayroll[]>('/payrolls/mine'),
  listWeeklyReports: (filters: { projectId?: string; weekFrom?: string; weekTo?: string; page?: number; pageSize?: number }) => request<PagedResult<WeeklyReport>>(`/weekly-reports${queryString(filters)}`),
  listAdminWeeklyReports: (filters: { projectId?: string; authorId?: string; weekFrom?: string; weekTo?: string; page?: number; pageSize?: number }) => request<PagedResult<WeeklyReport>>(`/admin/weekly-reports${queryString(filters)}`),
  exportWeeklyReports: (filters: { projectId?: string; weekFrom?: string; weekTo?: string }) => download(`/weekly-reports/export.xlsx${queryString(filters)}`),
  exportAdminWeeklyReports: (filters: { projectId?: string; authorId?: string; weekFrom?: string; weekTo?: string }) => download(`/admin/weekly-reports/export.xlsx${queryString(filters)}`),
  createWeeklyReport: (body: { projectId: string; weekStart: string; completedWork: string; nextWeekPlan: string; issues?: string }) => request<WeeklyReport>('/weekly-reports', { method: 'POST', body: JSON.stringify(body) }),
  updateWeeklyReport: (id: string, body: { projectId: string; weekStart: string; completedWork: string; nextWeekPlan: string; issues?: string; concurrencyToken: string }) => request<WeeklyReport>(`/weekly-reports/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  listMeetingRecordProjects: () => request<MeetingRecordProject[]>('/meeting-records/projects'),
  listMeetingRecords: (filters: { projectId?: string; dateFrom?: string; dateTo?: string; page?: number; pageSize?: number }) => request<PagedResult<MeetingRecordListRow>>(`/meeting-records${queryString(filters)}`),
  getMeetingRecord: (id: string) => request<MeetingRecordDetail>(`/meeting-records/${id}`),
  createMeetingRecord: (body: MeetingRecordPayload) => request<MeetingRecordDetail>('/meeting-records', { method: 'POST', body: JSON.stringify(body) }),
  updateMeetingRecord: (id: string, body: MeetingRecordPayload & { concurrencyToken: string }) => request<MeetingRecordDetail>(`/meeting-records/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteMeetingRecord: (id: string, concurrencyToken: string) => request<void>(`/admin/meeting-records/${id}${queryString({ concurrencyToken })}`, { method: 'DELETE' }),
  exportMeetingRecords: (projectId: string) => download(`/meeting-records/export.xlsx${queryString({ projectId })}`),
  getAdminSettings: () => request<{ registrationMode: RegistrationMode; updatedAt: string }>('/admin/registration-settings'),
  updateAdminSettings: (registrationMode: RegistrationMode) => request<{ registrationMode: RegistrationMode; updatedAt: string }>('/admin/registration-settings', { method: 'PUT', body: JSON.stringify({ registrationMode }) }),
  listRegistrationRequests: (filters: { status?: RegistrationRequestStatus; page?: number; pageSize?: number }) => request<PagedResult<RegistrationRequest>>(`/admin/registration-requests${queryString(filters)}`),
  approveRegistration: (id: string, body: { concurrencyToken: string }) => request<{ message: string }>(`/admin/registration-requests/${id}/approve`, { method: 'POST', body: JSON.stringify(body) }),
  rejectRegistration: (id: string, body: { concurrencyToken: string }) => request<{ message: string }>(`/admin/registration-requests/${id}/reject`, { method: 'POST', body: JSON.stringify(body) }),
  listUsers: (filters: { isActive?: boolean; keyword?: string; page?: number; pageSize?: number }) => request<PagedResult<AdminUser>>(`/admin/users${queryString(filters)}`),
  setUserActive: (id: string, active: boolean) => request<{ id: string; isActive: boolean }>(`/admin/users/${id}/${active ? 'enable' : 'disable'}`, { method: 'POST', body: '{}' }),
  setUserAdministrator: (id: string, administrator: boolean) => request<{ id: string; roles: string[] }>(`/admin/users/${id}/administrator/${administrator ? 'grant' : 'revoke'}`, { method: 'POST', body: '{}' }),
  resetUserPassword: (id: string, newPassword: string) => request<{ id: string; message: string }>(`/admin/users/${id}/password`, { method: 'PUT', body: JSON.stringify({ newPassword }) }),
  recordBankCardCopied: (id: string) => request<void>(`/admin/users/${id}/bank-card/copied`, { method: 'POST', body: '{}' }),
  getPaymentProfile: (id: string) => request<PaymentProfile>(`/admin/users/${id}/payment-profile`),
  listApplicants: (filters: { keyword?: string; page?: number; pageSize?: number }) => request<PagedResult<ApplicantOption>>(`/admin/applicants${queryString(filters)}`),
  listPayrollPeriods: () => request<PayrollPeriodSummary[]>('/admin/payroll-periods'),
  getCostDashboard: (filters: { fromMonth?: string; toMonth?: string; category?: CostCategory; userId?: string; projectId?: string; groupBy: 'person' | 'project'; page: number; pageSize: number }) => request<CostDashboardResult>(`/admin/cost-dashboard${queryString(filters)}`),
  getCostDashboardOptions: () => request<{ users: CostDashboardOption[]; projects: CostDashboardOption[] }>('/admin/cost-dashboard/options'),
  createPayrollPeriod: (payrollMonth: string) => request<PayrollPeriodDetail>('/admin/payroll-periods', { method: 'POST', body: JSON.stringify({ payrollMonth }) }),
  getPayrollPeriod: (id: string) => request<PayrollPeriodDetail>(`/admin/payroll-periods/${id}`),
  listPayrollCandidates: (id: string, keyword?: string) => request<PayrollCandidate[]>(`/admin/payroll-periods/${id}/candidates${queryString({ keyword })}`),
  addPayrollEntries: (id: string, body: { periodConcurrencyToken: string; userIds: string[] }) => request<PayrollPeriodDetail>(`/admin/payroll-periods/${id}/entries`, { method: 'POST', body: JSON.stringify(body) }),
  savePayrollEntries: (id: string, body: { periodConcurrencyToken: string; entries: PayrollEntryInput[] }) => request<PayrollPeriodDetail>(`/admin/payroll-periods/${id}/entries`, { method: 'PUT', body: JSON.stringify(body) }),
  removePayrollEntry: (periodId: string, entryId: string, body: { periodConcurrencyToken: string; entryConcurrencyToken: string }) => request<PayrollPeriodDetail>(`/admin/payroll-periods/${periodId}/entries/${entryId}/remove`, { method: 'POST', body: JSON.stringify(body) }),
  lockPayrollPeriod: (id: string, concurrencyToken: string) => request<PayrollPeriodDetail>(`/admin/payroll-periods/${id}/lock`, { method: 'POST', body: JSON.stringify({ concurrencyToken }) }),
  returnPayrollPeriodToDraft: (id: string, concurrencyToken: string) => request<PayrollPeriodDetail>(`/admin/payroll-periods/${id}/return-to-draft`, { method: 'POST', body: JSON.stringify({ concurrencyToken }) }),
  cancelPayrollPeriod: (id: string, concurrencyToken: string) => request<PayrollPeriodDetail>(`/admin/payroll-periods/${id}/cancel`, { method: 'POST', body: JSON.stringify({ concurrencyToken }) }),
  confirmPayrollPayout: (periodId: string, entryId: string, body: { periodConcurrencyToken: string; entryConcurrencyToken: string; note?: string }) => request<PayrollPeriodDetail>(`/admin/payroll-periods/${periodId}/entries/${entryId}/payout/confirm`, { method: 'POST', body: JSON.stringify(body) }),
  exportPayrollPeriod: (id: string) => download(`/admin/payroll-periods/${id}/export.xlsx`),
  listProjects: (filters: { isActive?: boolean; keyword?: string; page?: number; pageSize?: number }) => request<PagedResult<Project>>(`/admin/projects${queryString(filters)}`),
  createProject: (body: { code: string; name: string; description?: string }) => request<Project>('/admin/projects', { method: 'POST', body: JSON.stringify(body) }),
  updateProject: (id: string, body: { name: string; description?: string; concurrencyToken: string }) => request<Project>(`/admin/projects/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  setProjectActive: (id: string, active: boolean) => request<{ id: string; isActive: boolean; concurrencyToken: string }>(`/admin/projects/${id}/${active ? 'enable' : 'disable'}`, { method: 'POST', body: '{}' }),
  listClaimArchiveBatches: () => request<ClaimArchiveBatchSummary[]>('/admin/claim-archive-batches'),
  getClaimArchiveBatch: (id: string) => request<ClaimArchiveBatchSummary>(`/admin/claim-archive-batches/${id}`),
  previewClaimArchive: (body: { submittedFrom: string; submittedTo: string }) => request<ClaimArchivePreview>('/admin/claim-archive-batches/preview', { method: 'POST', body: JSON.stringify(body) }),
  createClaimArchiveBatch: (body: { name: string; submittedFrom: string; submittedTo: string }) => request<ClaimArchiveBatchSummary>('/admin/claim-archive-batches', { method: 'POST', body: JSON.stringify(body) }),
  renameClaimArchiveBatch: (id: string, body: { name: string; concurrencyToken: string }) => request<ClaimArchiveBatchSummary>(`/admin/claim-archive-batches/${id}/name`, { method: 'PUT', body: JSON.stringify(body) }),
  exportClaimArchiveBatch: (id: string) => download(`/admin/claim-archive-batches/${id}/export.zip`),
  listAdminClaims: (filters: { projectId?: string; applicantId?: string; status?: ClaimStatus; payoutStatus?: PayoutStatus; workQueue?: 'approval' | 'payout'; createdFrom?: string; createdTo?: string; archiveState?: ArchiveState; archiveBatchId?: string; page?: number; pageSize?: number }) => request<PagedResult<ClaimListRow> & { summary: { claimCount: number; totalAmount: number; reimbursementAmount: number; mealAllowanceAmount: number } }>(`/admin/claims${queryString(filters)}`),
  getClaimGroupSummary: (filters: { groupBy: 'project' | 'applicant' | 'archiveBatch'; projectId?: string; applicantId?: string; status?: ClaimStatus; payoutStatus?: PayoutStatus; workQueue?: 'approval' | 'payout'; createdFrom?: string; createdTo?: string; archiveState?: ArchiveState; archiveBatchId?: string }) => request<Array<{ key: string | null; label: string; claimCount: number; totalAmount: number }>>(`/admin/claims/group-summary${queryString(filters)}`),
  listAdminMealAllowances: (filters: { projectId?: string; applicantId?: string; tripFrom?: string; tripTo?: string; archiveState?: ArchiveState; archiveBatchId?: string; page?: number; pageSize?: number }) => request<PagedResult<MealAllowanceListRow> & { summary: { mealAllowanceCount: number; determinedAmount: number; pendingAmountCount: number } }>(`/admin/meal-allowances${queryString(filters)}`),
  getMealAllowanceGroupSummary: (filters: { groupBy: 'project' | 'applicant' | 'archiveBatch'; projectId?: string; applicantId?: string; tripFrom?: string; tripTo?: string; archiveState?: ArchiveState; archiveBatchId?: string }) => request<DashboardGroupRow[]>(`/admin/meal-allowances/group-summary${queryString(filters)}`),
  listAdminExpenseItems: (filters: { category?: ExpenseCategory; projectId?: string; applicantId?: string; expenseFrom?: string; expenseTo?: string; archiveState?: ArchiveState; archiveBatchId?: string; page?: number; pageSize?: number }) => request<PagedResult<ExpenseItemDashboardRow> & { summary: { expenseItemCount: number; totalAmount: number; pendingAmountCount: number } }>(`/admin/expense-items${queryString(filters)}`),
  getExpenseItemGroupSummary: (filters: { groupBy: 'project' | 'applicant' | 'category' | 'archiveBatch'; category?: ExpenseCategory; projectId?: string; applicantId?: string; expenseFrom?: string; expenseTo?: string; archiveState?: ArchiveState; archiveBatchId?: string }) => request<DashboardGroupRow[]>(`/admin/expense-items/group-summary${queryString(filters)}`),
  reviewClaim: (claimId: string, versionId: string, action: 'approve' | 'reject', body: { expectedCurrentVersionId: string; concurrencyToken: string; comment?: string }) => request<ClaimDetail>(`/admin/claims/${claimId}/versions/${versionId}/${action}`, { method: 'POST', body: JSON.stringify(body) }),
  confirmPayout: (claimId: string, body: { expectedCurrentVersionId: string; concurrencyToken: string; note?: string }) => request<ClaimDetail>(`/admin/claims/${claimId}/payout/confirm`, { method: 'POST', body: JSON.stringify(body) }),
  reviewMealAllowance: (claimId: string, action: 'approve' | 'reject', body: { expectedCurrentVersionId: string; claimConcurrencyToken: string; mealConcurrencyToken: string; dailyAmount?: number; comment?: string }) => request<ClaimDetail>(`/admin/claims/${claimId}/meal-allowance/${action}`, { method: 'POST', body: JSON.stringify(body) }),
  confirmMealAllowancePayout: (claimId: string, body: { expectedCurrentVersionId: string; claimConcurrencyToken: string; mealConcurrencyToken: string; note?: string }) => request<ClaimDetail>(`/admin/claims/${claimId}/meal-allowance/payout/confirm`, { method: 'POST', body: JSON.stringify(body) }),
  exportClaims: (filters: { projectId: string; submittedFrom?: string; submittedTo?: string }) => download(`/admin/claims/export.zip${queryString(filters)}`),
  message(error: unknown, fallback: string) {
    const data = error as ApiProblem
    if (data.code === 'CLAIM_VERSION_STALE') return '数据已发生变化，请刷新后重试。'
    if (data.code === 'MEAL_ALLOWANCE_STALE') return '餐补已发生变化，请刷新后重试。'
    if (data.code === 'PROFILE_INCOMPLETE') return '请先填写个人姓名和银行卡号。'
    if (data.code === 'USER_SELF_DISABLE') return '不能停用当前登录账户。'
    if (data.code === 'LAST_ADMIN_DISABLE') return '不能停用最后一个启用的管理员账户。'
    if (data.code === 'PASSWORD_INCORRECT') return '原密码不正确。'
    if (data.code === 'PASSWORD_UNCHANGED') return '新密码不能与原密码相同。'
    if (data.code === 'MEETING_RECORD_STALE') return '会议记录已被其他用户修改或删除，请刷新后重试。'
    if (data.code === 'MEETING_RECORD_EXPORT_EMPTY') return '所选项目暂无可导出的会议记录。'
    if (data.code === 'USER_INACTIVE_ROLE_CHANGE') return '停用用户不能设为管理员。'
    if (data.code === 'USER_SELF_ADMIN_REVOKE') return '不能取消当前登录账户的管理员角色。'
    if (data.code === 'SUPER_ADMIN_ROLE_REQUIRED') return '超级管理员账号不能取消管理员角色。'
    if (data.code === 'CLAIM_ARCHIVED') return '该报销已归档，不能再修改、审批或发放。'
    if (data.code === 'ARCHIVE_SCOPE_NOT_READY') return data.message || '所选范围存在不可归档报销。'
    if (data.code === 'ARCHIVE_NAME_CONFLICT') return '归档名称已存在，请使用其他名称。'
    if (data.code === 'USER_SELF_PASSWORD_RESET') return '请使用账号安全页面修改自己的密码。'
    return data.message ?? (Object.values(data.errors ?? {}).flat().join('；') || fallback)
  },
}
