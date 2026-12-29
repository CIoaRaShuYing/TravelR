using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.AspNetCore.Identity;

namespace TravelReimbursement.Api.Domain;

public enum RegistrationMode { Open, ApprovalRequired, Closed }
public enum RegistrationRequestStatus { Pending, Approved, Rejected }
public enum ClaimType { Travel, General }
public enum ClaimStatus { Draft, Submitted, Approved, Rejected, Cancelled }
public enum PayoutStatus { NotApplicable, Pending, Paid }
public enum MealAllowanceStatus { Draft, PendingTravelReview, PendingReview, Approved, Rejected, Cancelled }
public enum ExpenseCategory { DepartureTransport, ReturnTransport, Lodging, OfficeSupplies, Meal, Other, Unspecified, HardwarePurchase, ThirdPartySoftwareTesting }
public enum AttachmentScanStatus { Pending, Accepted, Rejected }
public enum AttachmentBindingStatus { Staged, Bound }
public enum AttachmentPurpose { Invoice, PaymentRecord, Contract }
public enum PayrollPeriodStatus { Draft, ReadyForPayout, Completed, Cancelled }

public sealed class AppUser : IdentityUser<Guid>
{
    public string DisplayName { get; set; } = string.Empty;
    public string? PersonalName { get; set; }
    public string? BankCardProtected { get; set; }
    public bool IsActive { get; set; } = true;
}

public sealed class SystemSettings
{
    public int Id { get; set; } = 1;
    public RegistrationMode RegistrationMode { get; set; } = RegistrationMode.ApprovalRequired;
    public DateTimeOffset UpdatedAt { get; set; } = DateTimeOffset.UtcNow;
    public Guid? UpdatedById { get; set; }
}

public sealed class RegistrationRequest
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string DisplayName { get; set; } = string.Empty;
    public string PhoneNumber { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public RegistrationRequestStatus Status { get; set; } = RegistrationRequestStatus.Pending;
    public Guid? ReviewedById { get; set; }
    public DateTimeOffset? ReviewedAt { get; set; }
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    [ConcurrencyCheck]
    public Guid ConcurrencyToken { get; set; } = Guid.NewGuid();
}

public sealed class Project
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Code { get; set; } = string.Empty;
    public string NormalizedCode { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public bool IsActive { get; set; } = true;
    public Guid CreatedById { get; set; }
    public Guid UpdatedById { get; set; }
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset UpdatedAt { get; set; } = DateTimeOffset.UtcNow;
    [ConcurrencyCheck]
    public Guid ConcurrencyToken { get; set; } = Guid.NewGuid();
    public List<ClaimVersion> ClaimVersions { get; set; } = [];
}

public sealed class ClaimArchiveBatch
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Name { get; set; } = string.Empty;
    public string NormalizedName { get; set; } = string.Empty;
    public DateOnly SubmittedFrom { get; set; }
    public DateOnly SubmittedTo { get; set; }
    public Guid CreatedById { get; set; }
    public AppUser CreatedBy { get; set; } = null!;
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset UpdatedAt { get; set; } = DateTimeOffset.UtcNow;
    [ConcurrencyCheck]
    public Guid ConcurrencyToken { get; set; } = Guid.NewGuid();
    public List<ReimbursementClaim> Claims { get; set; } = [];
}

public sealed class ReimbursementClaim
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string ClaimNumber { get; set; } = string.Empty;
    public Guid ApplicantId { get; set; }
    public AppUser Applicant { get; set; } = null!;
    public ClaimType Type { get; set; }
    public Guid? CurrentVersionId { get; set; }
    public ClaimVersion? CurrentVersion { get; set; }
    public ClaimStatus Status { get; set; } = ClaimStatus.Draft;
    public PayoutStatus PayoutStatus { get; set; } = PayoutStatus.NotApplicable;
    public Guid? ArchiveBatchId { get; set; }
    public ClaimArchiveBatch? ArchiveBatch { get; set; }
    [ConcurrencyCheck]
    public Guid ConcurrencyToken { get; set; } = Guid.NewGuid();
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset UpdatedAt { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset? SubmittedAt { get; set; }
    public DateTimeOffset? ReviewedAt { get; set; }
    public DateTimeOffset? CancelledAt { get; set; }
    public DateTimeOffset? PaidAt { get; set; }
    public List<ClaimVersion> Versions { get; set; } = [];
    public List<ApprovalRecord> ApprovalRecords { get; set; } = [];
    public PayoutRecord? PayoutRecord { get; set; }
    public List<AttachmentAsset> AttachmentAssets { get; set; } = [];
}

public sealed class ClaimVersion
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid ClaimId { get; set; }
    public ReimbursementClaim Claim { get; set; } = null!;
    public int VersionNumber { get; set; }
    public Guid ProjectId { get; set; }
    public Project Project { get; set; } = null!;
    public string ProjectCodeSnapshot { get; set; } = string.Empty;
    public string ProjectNameSnapshot { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public decimal TotalAmount { get; set; }
    public Guid CreatedById { get; set; }
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset? SupersededAt { get; set; }
    public TravelItinerary? TravelItinerary { get; set; }
    public MealAllowance? MealAllowance { get; set; }
    public List<ExpenseItem> ExpenseItems { get; set; } = [];
    public List<ApprovalRecord> ApprovalRecords { get; set; } = [];
}

public sealed class MealAllowance
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid ClaimVersionId { get; set; }
    public ClaimVersion ClaimVersion { get; set; } = null!;
    public DateOnly? DepartureDate { get; set; }
    public DateOnly? ReturnDate { get; set; }
    public int Days { get; set; }
    public decimal? DailyAmount { get; set; }
    public decimal? TotalAmount { get; set; }
    public MealAllowanceStatus Status { get; set; } = MealAllowanceStatus.Draft;
    public PayoutStatus PayoutStatus { get; set; } = PayoutStatus.NotApplicable;
    public Guid? ReviewedById { get; set; }
    public DateTimeOffset? ReviewedAt { get; set; }
    public string? ReviewComment { get; set; }
    public DateTimeOffset? PaidAt { get; set; }
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset UpdatedAt { get; set; } = DateTimeOffset.UtcNow;
    [ConcurrencyCheck]
    public Guid ConcurrencyToken { get; set; } = Guid.NewGuid();
    public List<MealAllowanceApprovalRecord> ApprovalRecords { get; set; } = [];
    public MealAllowancePayoutRecord? PayoutRecord { get; set; }
}

public sealed class MealAllowanceApprovalRecord
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid MealAllowanceId { get; set; }
    public MealAllowance MealAllowance { get; set; } = null!;
    public MealAllowanceStatus FromStatus { get; set; }
    public MealAllowanceStatus ToStatus { get; set; }
    public decimal? DailyAmount { get; set; }
    public decimal? TotalAmount { get; set; }
    public Guid ActorId { get; set; }
    [NotMapped]
    public string? ActorDisplayName { get; set; }
    public string? Comment { get; set; }
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
}

public sealed class MealAllowancePayoutRecord
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid MealAllowanceId { get; set; }
    public MealAllowance MealAllowance { get; set; } = null!;
    public decimal Amount { get; set; }
    public string RecipientName { get; set; } = string.Empty;
    public string BankCardLastFour { get; set; } = string.Empty;
    public Guid ConfirmedById { get; set; }
    [NotMapped]
    public string? ConfirmedByDisplayName { get; set; }
    public string? Note { get; set; }
    public DateTimeOffset ConfirmedAt { get; set; } = DateTimeOffset.UtcNow;
}

public sealed class TravelItinerary
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid ClaimVersionId { get; set; }
    public ClaimVersion ClaimVersion { get; set; } = null!;
    public string? DepartureLocation { get; set; }
    public string? Destination { get; set; }
    public DateOnly? DepartureDate { get; set; }
    public DateOnly? ReturnDate { get; set; }
}

public sealed class ExpenseItem
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid ClaimVersionId { get; set; }
    public ClaimVersion ClaimVersion { get; set; } = null!;
    public Guid ClientKey { get; set; }
    public ExpenseCategory Category { get; set; }
    public decimal? Amount { get; set; }
    public string Currency { get; set; } = "CNY";
    public DateOnly? ExpenseDate { get; set; }
    public string? Merchant { get; set; }
    public string? Note { get; set; }
    public List<ExpenseItemAttachment> AttachmentLinks { get; set; } = [];
}

public sealed class AttachmentAsset
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid OwnerId { get; set; }
    public AppUser Owner { get; set; } = null!;
    public Guid? BoundClaimId { get; set; }
    public ReimbursementClaim? BoundClaim { get; set; }
    public string ObjectKey { get; set; } = string.Empty;
    public string OriginalFileName { get; set; } = string.Empty;
    public string ContentType { get; set; } = string.Empty;
    public long Size { get; set; }
    public string Sha256 { get; set; } = string.Empty;
    public AttachmentPurpose Purpose { get; set; } = AttachmentPurpose.Invoice;
    public AttachmentScanStatus ScanStatus { get; set; } = AttachmentScanStatus.Accepted;
    public AttachmentBindingStatus BindingStatus { get; set; } = AttachmentBindingStatus.Staged;
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    public List<ExpenseItemAttachment> ExpenseItemLinks { get; set; } = [];
}

public sealed class ExpenseItemAttachment
{
    public Guid ExpenseItemId { get; set; }
    public ExpenseItem ExpenseItem { get; set; } = null!;
    public Guid AttachmentAssetId { get; set; }
    public AttachmentAsset AttachmentAsset { get; set; } = null!;
}

public sealed class ApprovalRecord
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid ClaimId { get; set; }
    public ReimbursementClaim Claim { get; set; } = null!;
    public Guid ClaimVersionId { get; set; }
    public ClaimVersion ClaimVersion { get; set; } = null!;
    public ClaimStatus FromStatus { get; set; }
    public ClaimStatus ToStatus { get; set; }
    public Guid ActorId { get; set; }
    [NotMapped]
    public string? ActorDisplayName { get; set; }
    public string? Comment { get; set; }
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
}

public sealed class PayoutRecord
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid ClaimId { get; set; }
    public ReimbursementClaim Claim { get; set; } = null!;
    public Guid ApprovedVersionId { get; set; }
    public ClaimVersion ApprovedVersion { get; set; } = null!;
    public decimal Amount { get; set; }
    public string RecipientName { get; set; } = string.Empty;
    public string BankCardLastFour { get; set; } = string.Empty;
    public Guid ConfirmedById { get; set; }
    [NotMapped]
    public string? ConfirmedByDisplayName { get; set; }
    public string? Note { get; set; }
    public DateTimeOffset ConfirmedAt { get; set; } = DateTimeOffset.UtcNow;
}

public sealed class PayrollPeriod
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public DateOnly PayrollMonth { get; set; }
    public PayrollPeriodStatus Status { get; set; } = PayrollPeriodStatus.Draft;
    public Guid CreatedById { get; set; }
    public AppUser CreatedBy { get; set; } = null!;
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset UpdatedAt { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset? LockedAt { get; set; }
    public DateTimeOffset? CompletedAt { get; set; }
    public DateTimeOffset? CancelledAt { get; set; }
    [ConcurrencyCheck]
    public Guid ConcurrencyToken { get; set; } = Guid.NewGuid();
    public List<PayrollEntry> Entries { get; set; } = [];
}

public sealed class PayrollEntry
{
    public Guid? ProjectId { get; set; }
    public Project? Project { get; set; }
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid PayrollPeriodId { get; set; }
    public PayrollPeriod PayrollPeriod { get; set; } = null!;
    public Guid UserId { get; set; }
    public AppUser User { get; set; } = null!;
    public string EmployeeDisplayNameSnapshot { get; set; } = string.Empty;
    public string? EmployeePersonalNameSnapshot { get; set; }
    public string? BankCardLastFourSnapshot { get; set; }
    public decimal BaseSalary { get; set; }
    public decimal PerformanceSalary { get; set; }
    public decimal Bonus { get; set; }
    public decimal Allowance { get; set; }
    public decimal OtherIncrease { get; set; }
    public decimal SocialSecurityDeduction { get; set; }
    public decimal HousingFundDeduction { get; set; }
    public decimal IndividualIncomeTax { get; set; }
    public decimal OtherDeduction { get; set; }
    public decimal GrossPay { get; set; }
    public decimal TotalDeductions { get; set; }
    public decimal NetPay { get; set; }
    public string? Note { get; set; }
    public PayoutStatus PayoutStatus { get; set; } = PayoutStatus.NotApplicable;
    public Guid UpdatedById { get; set; }
    public AppUser UpdatedBy { get; set; } = null!;
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset UpdatedAt { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset? PaidAt { get; set; }
    [ConcurrencyCheck]
    public Guid ConcurrencyToken { get; set; } = Guid.NewGuid();
    public PayrollPayoutRecord? PayoutRecord { get; set; }
}

public sealed class PayrollPayoutRecord
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid PayrollEntryId { get; set; }
    public PayrollEntry PayrollEntry { get; set; } = null!;
    public DateOnly PayrollMonth { get; set; }
    public decimal Amount { get; set; }
    public string RecipientName { get; set; } = string.Empty;
    public string BankCardLastFour { get; set; } = string.Empty;
    public Guid ConfirmedById { get; set; }
    [NotMapped]
    public string? ConfirmedByDisplayName { get; set; }
    public DateTimeOffset ConfirmedAt { get; set; } = DateTimeOffset.UtcNow;
    public string? Note { get; set; }
}

public sealed class WeeklyReport
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid AuthorId { get; set; }
    public AppUser Author { get; set; } = null!;
    public Guid ProjectId { get; set; }
    public Project Project { get; set; } = null!;
    public DateOnly WeekStart { get; set; }
    public string CompletedWork { get; set; } = string.Empty;
    public string NextWeekPlan { get; set; } = string.Empty;
    public string? Issues { get; set; }
    public Guid LastEditedById { get; set; }
    public AppUser LastEditedBy { get; set; } = null!;
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset UpdatedAt { get; set; } = DateTimeOffset.UtcNow;
    [ConcurrencyCheck]
    public Guid ConcurrencyToken { get; set; } = Guid.NewGuid();
}

public sealed class MeetingRecord
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid ProjectId { get; set; }
    public Project Project { get; set; } = null!;
    public DateOnly MeetingDate { get; set; }
    public string Location { get; set; } = string.Empty;
    public Guid CreatedById { get; set; }
    public AppUser CreatedBy { get; set; } = null!;
    public Guid LastEditedById { get; set; }
    public AppUser LastEditedBy { get; set; } = null!;
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset UpdatedAt { get; set; } = DateTimeOffset.UtcNow;
    public Guid? DeletedById { get; set; }
    public AppUser? DeletedBy { get; set; }
    public DateTimeOffset? DeletedAt { get; set; }
    [ConcurrencyCheck]
    public Guid ConcurrencyToken { get; set; } = Guid.NewGuid();
    public List<MeetingParticipant> Participants { get; set; } = [];
    public List<MeetingRecordItem> Items { get; set; } = [];
}

public sealed class MeetingParticipant
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid MeetingRecordId { get; set; }
    public MeetingRecord MeetingRecord { get; set; } = null!;
    public int SortOrder { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Organization { get; set; }
    public string? Title { get; set; }
    public string? Phone { get; set; }
}

public sealed class MeetingRecordItem
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid MeetingRecordId { get; set; }
    public MeetingRecord MeetingRecord { get; set; } = null!;
    public int SortOrder { get; set; }
    public string Content { get; set; } = string.Empty;
    public string? Status { get; set; }
    public DateOnly? DueDate { get; set; }
    public string? Owner { get; set; }
}

public sealed class AuditLog
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public Guid? ActorId { get; set; }
    public string Action { get; set; } = string.Empty;
    public string EntityType { get; set; } = string.Empty;
    public string EntityId { get; set; } = string.Empty;
    public string? Context { get; set; }
    public string TraceId { get; set; } = string.Empty;
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
}
