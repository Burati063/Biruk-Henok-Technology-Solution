/**
 * Contact, briefing form, and project media options for the portfolio site.
 *
 * contactEmail: the team inbox. Contact buttons use it. If no form service is
 *   set, the request form opens the visitor's email app addressed to this value.
 * contactPhone: optional phone number for the "Call the team" button.
 * web3formsAccessKey: optional key from https://web3forms.com for the inbox in
 *   contactEmail. When set, the request form sends the message straight to that
 *   inbox. Get the key: open https://web3forms.com, enter the inbox address, and
 *   copy the access key from the email. The key is public by design.
 * contactEndpoint: optional other form service URL (for example a Formspree URL).
 *   Used only when web3formsAccessKey is empty.
 *
 * projectMedia: pictures and videos for each project card.
 *   Keys match the data-project value on each card in index.html:
 *   fms, sels, logistics, suspect, visitor, abis, crims, afis, cib.
 *   The card image is always the first picture. Media files must be stored
 *   under assets/ with plain ASCII names (letters, digits, . _ / -).
 *
 * Current set:
 *   Pictures: fms, sels, logistics, suspect, abis, crims, afis, cib.
 *   Videos: abis and afis only.
 *   EFP Visitor Management System (visitor): card picture only; no Pictures button or video.
 *
 * Leave a value empty ("") or a list empty to turn that option off.
 */
window.PORTFOLIO_CONFIG = {
  contactEmail: "birukkass4@gmail.com",
  contactPhone: "",
  web3formsAccessKey: "6fe00112-0eec-46e6-a0e9-d96d5a787d2c",
  contactEndpoint: "",
  briefingSubject: "Request for briefing: Government and law enforcement systems portfolio",
  projectMedia: {
    fms: {
      images: [
        { src: "assets/media/fms/activate-account.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: activate account" },
        { src: "assets/media/fms/admin-activations.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: admin activations" },
        { src: "assets/media/fms/admin-analytics.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: admin analytics" },
        { src: "assets/media/fms/admin-audit-log.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: admin audit log" },
        { src: "assets/media/fms/admin-create-user-success.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: admin create user success" },
        { src: "assets/media/fms/admin-create-user.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: admin create user" },
        { src: "assets/media/fms/admin-dashboard.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: admin dashboard" },
        { src: "assets/media/fms/admin-edit-user.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: admin edit user" },
        { src: "assets/media/fms/admin-password-reset-requests.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: admin password reset requests" },
        { src: "assets/media/fms/admin-reset-reveal-confirm.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: admin reset reveal confirm" },
        { src: "assets/media/fms/admin-user-list-actions.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: admin user list actions" },
        { src: "assets/media/fms/admin-user-list.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: admin user list" },
        { src: "assets/media/fms/all-cases-case-detail.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: all cases case detail" },
        { src: "assets/media/fms/change-password-form.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: change password form" },
        { src: "assets/media/fms/class-case-assignment.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: class case assignment" },
        { src: "assets/media/fms/class-confirm-assignment.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: class confirm assignment" },
        { src: "assets/media/fms/class-dashboard-actions.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: class dashboard actions" },
        { src: "assets/media/fms/class-dashboard.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: class dashboard" },
        { src: "assets/media/fms/class-review-approve.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: class review approve" },
        { src: "assets/media/fms/class-review-cases.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: class review cases" },
        { src: "assets/media/fms/class-review-reject.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: class review reject" },
        { src: "assets/media/fms/class-review-window-decision.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: class review window decision" },
        { src: "assets/media/fms/class-review-window.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: class review window" },
        { src: "assets/media/fms/custodian-case-details.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: custodian case details" },
        { src: "assets/media/fms/custodian-case-documents.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: custodian case documents" },
        { src: "assets/media/fms/custodian-delete-reason-dialog-filled.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: custodian delete reason dialog filled" },
        { src: "assets/media/fms/custodian-delete-reason-dialog.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: custodian delete reason dialog" },
        { src: "assets/media/fms/custodian-evidence-items.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: custodian evidence items" },
        { src: "assets/media/fms/custodian-evidence-withdraw.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: custodian evidence withdraw" },
        { src: "assets/media/fms/custodian-existing-documents.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: custodian existing documents" },
        { src: "assets/media/fms/custodian-main-all-cases.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: custodian main all cases" },
        { src: "assets/media/fms/custodian-my-cases-actions.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: custodian my cases actions" },
        { src: "assets/media/fms/custodian-my-cases.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: custodian my cases" },
        { src: "assets/media/fms/custodian-needs-review-actions.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: custodian needs review actions" },
        { src: "assets/media/fms/custodian-needs-review-missing-evidence.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: custodian needs review missing evidence" },
        { src: "assets/media/fms/custodian-needs-review.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: custodian needs review" },
        { src: "assets/media/fms/custodian-new-case-form.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: custodian new case form" },
        { src: "assets/media/fms/custodian-resolve-flag.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: custodian resolve flag" },
        { src: "assets/media/fms/custodian-revise-page.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: custodian revise page" },
        { src: "assets/media/fms/duplicate-letter-error.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: duplicate letter error" },
        { src: "assets/media/fms/forgot-password-email.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: forgot password email" },
        { src: "assets/media/fms/lab-analysis-summary.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: lab analysis summary" },
        { src: "assets/media/fms/lab-case-details-revealed.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: lab case details revealed" },
        { src: "assets/media/fms/lab-case-evidence-check.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: lab case evidence check" },
        { src: "assets/media/fms/lab-case-queued.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: lab case queued" },
        { src: "assets/media/fms/lab-flag-missing.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: lab flag missing" },
        { src: "assets/media/fms/labtech-dashboard-actions.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: labtech dashboard actions" },
        { src: "assets/media/fms/labtech-dashboard.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: labtech dashboard" },
        { src: "assets/media/fms/login-am.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: login am" },
        { src: "assets/media/fms/management-all-cases.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: management all cases" },
        { src: "assets/media/fms/management-analytics.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: management analytics" },
        { src: "assets/media/fms/management-dashboard-counters.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: management dashboard counters" },
        { src: "assets/media/fms/mfa-phone.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: mfa phone" },
        { src: "assets/media/fms/mfa-setup.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: mfa setup" },
        { src: "assets/media/fms/mfa-verify.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: mfa verify" },
        { src: "assets/media/fms/notifications-panel-01.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: notifications panel 01" },
        { src: "assets/media/fms/notifications-panel-02.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: notifications panel 02" },
        { src: "assets/media/fms/notifications-panel-03.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: notifications panel 03" },
        { src: "assets/media/fms/notifications-panel-04.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: notifications panel 04" },
        { src: "assets/media/fms/notifications-panel-05.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: notifications panel 05" },
        { src: "assets/media/fms/notifications-panel-06.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: notifications panel 06" },
        { src: "assets/media/fms/photo-2025-08-17-19-51-20.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: photo 2025 08 17 19 51 20" },
        { src: "assets/media/fms/photo-2025-08-17-19-51-22.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: photo 2025 08 17 19 51 22" },
        { src: "assets/media/fms/public-dashboard-light.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: public dashboard light" },
        { src: "assets/media/fms/public-dashboard.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: public dashboard" },
        { src: "assets/media/fms/reset-password-code-step.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: reset password code step" },
        { src: "assets/media/fms/sidebar-menu-03.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: sidebar menu 03" },
        { src: "assets/media/fms/sidebar-menu-04.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: sidebar menu 04" },
        { src: "assets/media/fms/sidebar-menu-05.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: sidebar menu 05" },
        { src: "assets/media/fms/sidebar-menu-06.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: sidebar menu 06" },
        { src: "assets/media/fms/topbar-language.webp", alt: "Ethiopia Federal Police Forensic Case Management System screenshot: topbar language" }
      ]
    },
    sels: {
      images: [
        { src: "assets/media/sels/00-public-login.webp", alt: "Secured Evidence and Letter Exchange System screenshot: 00 public login" },
        { src: "assets/media/sels/01-public-request-access.webp", alt: "Secured Evidence and Letter Exchange System screenshot: 01 public request access" },
        { src: "assets/media/sels/02-public-verify-letter.webp", alt: "Secured Evidence and Letter Exchange System screenshot: 02 public verify letter" },
        { src: "assets/media/sels/admin-accounts.webp", alt: "Secured Evidence and Letter Exchange System screenshot: admin accounts" },
        { src: "assets/media/sels/admin-institutions.webp", alt: "Secured Evidence and Letter Exchange System screenshot: admin institutions" },
        { src: "assets/media/sels/admin-onboarding.webp", alt: "Secured Evidence and Letter Exchange System screenshot: admin onboarding" },
        { src: "assets/media/sels/admin-status.webp", alt: "Secured Evidence and Letter Exchange System screenshot: admin status" },
        { src: "assets/media/sels/directorate-approvals.webp", alt: "Secured Evidence and Letter Exchange System screenshot: directorate approvals" },
        { src: "assets/media/sels/directorate-cases.webp", alt: "Secured Evidence and Letter Exchange System screenshot: directorate cases" },
        { src: "assets/media/sels/directorate-compose.webp", alt: "Secured Evidence and Letter Exchange System screenshot: directorate compose" },
        { src: "assets/media/sels/directorate-dashboard.webp", alt: "Secured Evidence and Letter Exchange System screenshot: directorate dashboard" },
        { src: "assets/media/sels/directorate-internal-letter.webp", alt: "Secured Evidence and Letter Exchange System screenshot: directorate internal letter" },
        { src: "assets/media/sels/directorate-internal-request.webp", alt: "Secured Evidence and Letter Exchange System screenshot: directorate internal request" },
        { src: "assets/media/sels/directorate-letter.webp", alt: "Secured Evidence and Letter Exchange System screenshot: directorate letter" },
        { src: "assets/media/sels/directorate-request-detail.webp", alt: "Secured Evidence and Letter Exchange System screenshot: directorate request detail" },
        { src: "assets/media/sels/directorate-requests.webp", alt: "Secured Evidence and Letter Exchange System screenshot: directorate requests" },
        { src: "assets/media/sels/directorate-settings.webp", alt: "Secured Evidence and Letter Exchange System screenshot: directorate settings" },
        { src: "assets/media/sels/directorate-status.webp", alt: "Secured Evidence and Letter Exchange System screenshot: directorate status" },
        { src: "assets/media/sels/institution-compose.webp", alt: "Secured Evidence and Letter Exchange System screenshot: institution compose" },
        { src: "assets/media/sels/institution-dashboard.webp", alt: "Secured Evidence and Letter Exchange System screenshot: institution dashboard" },
        { src: "assets/media/sels/institution-inbox.webp", alt: "Secured Evidence and Letter Exchange System screenshot: institution inbox" },
        { src: "assets/media/sels/institution-request-detail.webp", alt: "Secured Evidence and Letter Exchange System screenshot: institution request detail" },
        { src: "assets/media/sels/institution-sent.webp", alt: "Secured Evidence and Letter Exchange System screenshot: institution sent" },
        { src: "assets/media/sels/institution-status.webp", alt: "Secured Evidence and Letter Exchange System screenshot: institution status" },
        { src: "assets/media/sels/registry-cases.webp", alt: "Secured Evidence and Letter Exchange System screenshot: registry cases" },
        { src: "assets/media/sels/registry-history.webp", alt: "Secured Evidence and Letter Exchange System screenshot: registry history" },
        { src: "assets/media/sels/registry-queue.webp", alt: "Secured Evidence and Letter Exchange System screenshot: registry queue" },
        { src: "assets/media/sels/registry-requests.webp", alt: "Secured Evidence and Letter Exchange System screenshot: registry requests" },
        { src: "assets/media/sels/registry-status.webp", alt: "Secured Evidence and Letter Exchange System screenshot: registry status" },
        { src: "assets/media/sels/secretariat-queue.webp", alt: "Secured Evidence and Letter Exchange System screenshot: secretariat queue" },
        { src: "assets/media/sels/secretariat-requests.webp", alt: "Secured Evidence and Letter Exchange System screenshot: secretariat requests" },
        { src: "assets/media/sels/secretariat-status.webp", alt: "Secured Evidence and Letter Exchange System screenshot: secretariat status" }
      ]
    },
    logistics: {
      images: [
        { src: "assets/media/logistics/03-dashboard-am.webp", alt: "EFP Logistics Management System screenshot: 03 dashboard am" },
        { src: "assets/media/logistics/06-inspections.webp", alt: "EFP Logistics Management System screenshot: 06 inspections" },
        { src: "assets/media/logistics/11-users.webp", alt: "EFP Logistics Management System screenshot: 11 users" },
        { src: "assets/media/logistics/12-audit.webp", alt: "EFP Logistics Management System screenshot: 12 audit" },
        { src: "assets/media/logistics/13-profile.webp", alt: "EFP Logistics Management System screenshot: 13 profile" },
        { src: "assets/media/logistics/15-intake-new.webp", alt: "EFP Logistics Management System screenshot: 15 intake new" },
        { src: "assets/media/logistics/15-intake-new-2.webp", alt: "EFP Logistics Management System screenshot: 15 intake new 2" },
        { src: "assets/media/logistics/16-workorder-detail.webp", alt: "EFP Logistics Management System screenshot: 16 workorder detail" },
        { src: "assets/media/logistics/16-workorder-detail-2.webp", alt: "EFP Logistics Management System screenshot: 16 workorder detail 2" },
        { src: "assets/media/logistics/17-claim-detail.webp", alt: "EFP Logistics Management System screenshot: 17 claim detail" },
        { src: "assets/media/logistics/17-claim-detail-2.webp", alt: "EFP Logistics Management System screenshot: 17 claim detail 2" },
        { src: "assets/media/logistics/19-intakes-am.webp", alt: "EFP Logistics Management System screenshot: 19 intakes am" },
        { src: "assets/media/logistics/login-en-hi.webp", alt: "EFP Logistics Management System screenshot: login en hi" }
      ]
    },
    suspect: {
      images: [
        { src: "assets/media/suspect/00-public-login.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 00 public login" },
        { src: "assets/media/suspect/01-public-reset-password.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 01 public reset password" },
        { src: "assets/media/suspect/02-officer-dashboard.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 02 officer dashboard" },
        { src: "assets/media/suspect/03-officer-suspects.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 03 officer suspects" },
        { src: "assets/media/suspect/04-officer-suspect-register.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 04 officer suspect register" },
        { src: "assets/media/suspect/05-officer-suspect-detail.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 05 officer suspect detail" },
        { src: "assets/media/suspect/06-officer-case-record.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 06 officer case record" },
        { src: "assets/media/suspect/07-officer-watchlist-blacklist.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 07 officer watchlist blacklist" },
        { src: "assets/media/suspect/08-officer-watchlist-wanted.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 08 officer watchlist wanted" },
        { src: "assets/media/suspect/09-officer-queries-incoming.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 09 officer queries incoming" },
        { src: "assets/media/suspect/10-officer-queries-outgoing.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 10 officer queries outgoing" },
        { src: "assets/media/suspect/11-officer-search.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 11 officer search" },
        { src: "assets/media/suspect/12-officer-profile.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 12 officer profile" },
        { src: "assets/media/suspect/13-subcityhead-dashboard.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 13 subcityhead dashboard" },
        { src: "assets/media/suspect/14-subcityhead-suspects.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 14 subcityhead suspects" },
        { src: "assets/media/suspect/15-subcityhead-watchlist.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 15 subcityhead watchlist" },
        { src: "assets/media/suspect/16-subcityhead-queries.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 16 subcityhead queries" },
        { src: "assets/media/suspect/17-subcityhead-search.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 17 subcityhead search" },
        { src: "assets/media/suspect/18-subcityhead-profile.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 18 subcityhead profile" },
        { src: "assets/media/suspect/19-commissionhead-dashboard.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 19 commissionhead dashboard" },
        { src: "assets/media/suspect/20-commissionhead-suspects.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 20 commissionhead suspects" },
        { src: "assets/media/suspect/21-commissionhead-watchlist.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 21 commissionhead watchlist" },
        { src: "assets/media/suspect/22-commissionhead-queries.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 22 commissionhead queries" },
        { src: "assets/media/suspect/23-commissionhead-search.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 23 commissionhead search" },
        { src: "assets/media/suspect/24-commissionhead-profile.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 24 commissionhead profile" },
        { src: "assets/media/suspect/25-admin-users.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 25 admin users" },
        { src: "assets/media/suspect/26-admin-password-assist.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 26 admin password assist" },
        { src: "assets/media/suspect/27-admin-audit.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 27 admin audit" },
        { src: "assets/media/suspect/28-admin-profile.webp", alt: "Addis Ababa Police Suspect Information Sharing System screenshot: 28 admin profile" }
      ]
    },
    abis: {
      images: [
        { src: "assets/media/abis/1.webp", alt: "ABIS screenshot 1" },
        { src: "assets/media/abis/2.webp", alt: "ABIS screenshot 2" },
        { src: "assets/media/abis/3.webp", alt: "ABIS screenshot 3" },
        { src: "assets/media/abis/4.webp", alt: "ABIS screenshot 4" },
        { src: "assets/media/abis/20260219-171108.webp", alt: "ABIS screenshot: 20260219 171108" },
        { src: "assets/media/abis/20260219-171125.webp", alt: "ABIS screenshot: 20260219 171125" },
        { src: "assets/media/abis/20260219-171139.webp", alt: "ABIS screenshot: 20260219 171139" },
        { src: "assets/media/abis/20260219-171202.webp", alt: "ABIS screenshot: 20260219 171202" },
        { src: "assets/media/abis/20260219-171219.webp", alt: "ABIS screenshot: 20260219 171219" },
        { src: "assets/media/abis/photo-2026-08-06-01-10-30.webp", alt: "ABIS screenshot: photo 2026 08 06 01 10 30" },
        { src: "assets/media/abis/photo-2026-08-06-01-10-35.webp", alt: "ABIS screenshot: photo 2026 08 06 01 10 35" },
        { src: "assets/media/abis/photo-2026-08-06-01-10-46.webp", alt: "ABIS screenshot: photo 2026 08 06 01 10 46" },
        { src: "assets/media/abis/photo-2026-08-06-01-10-51.webp", alt: "ABIS screenshot: photo 2026 08 06 01 10 51" },
        { src: "assets/media/abis/photo-2026-08-06-01-10-57.webp", alt: "ABIS screenshot: photo 2026 08 06 01 10 57" },
        { src: "assets/media/abis/photo-2026-08-06-01-11-45.webp", alt: "ABIS screenshot: photo 2026 08 06 01 11 45" },
        { src: "assets/media/abis/photo-2026-08-06-01-15-44.webp", alt: "ABIS screenshot: photo 2026 08 06 01 15 44" }
      ],
      videos: [
        { src: "assets/media/abis/abis-demo.mp4", type: "video/mp4", poster: "assets/img/abis.jpg" }
      ]
    },
    crims: {
      images: [
        { src: "assets/media/crims/crims.webp", alt: "CRIMS screenshot: crims" },
        { src: "assets/media/crims/screenshot-2025-09-19-161521.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 161521" },
        { src: "assets/media/crims/screenshot-2025-09-19-161556.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 161556" },
        { src: "assets/media/crims/screenshot-2025-09-19-161621.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 161621" },
        { src: "assets/media/crims/screenshot-2025-09-19-161637.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 161637" },
        { src: "assets/media/crims/screenshot-2025-09-19-161707.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 161707" },
        { src: "assets/media/crims/screenshot-2025-09-19-161744.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 161744" },
        { src: "assets/media/crims/screenshot-2025-09-19-161756.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 161756" },
        { src: "assets/media/crims/screenshot-2025-09-19-161824.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 161824" },
        { src: "assets/media/crims/screenshot-2025-09-19-162341.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 162341" },
        { src: "assets/media/crims/screenshot-2025-09-19-162400.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 162400" },
        { src: "assets/media/crims/screenshot-2025-09-19-162417.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 162417" },
        { src: "assets/media/crims/screenshot-2025-09-19-162455.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 162455" },
        { src: "assets/media/crims/screenshot-2025-09-19-162507.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 162507" },
        { src: "assets/media/crims/screenshot-2025-09-19-162609.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 162609" },
        { src: "assets/media/crims/screenshot-2025-09-19-162620.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 162620" },
        { src: "assets/media/crims/screenshot-2025-09-19-162633.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 162633" },
        { src: "assets/media/crims/screenshot-2025-09-19-164212.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 164212" },
        { src: "assets/media/crims/screenshot-2025-09-19-164321.webp", alt: "CRIMS screenshot: screenshot 2025 09 19 164321" }
      ]
    },
    afis: {
      images: [
        { src: "assets/media/afis/1.webp", alt: "AFIS-Like Good Conduct Certificate & Fingerprint Booking Portal screenshot 1" },
        { src: "assets/media/afis/2.webp", alt: "AFIS-Like Good Conduct Certificate & Fingerprint Booking Portal screenshot 2" },
        { src: "assets/media/afis/3.webp", alt: "AFIS-Like Good Conduct Certificate & Fingerprint Booking Portal screenshot 3" },
        { src: "assets/media/afis/4.webp", alt: "AFIS-Like Good Conduct Certificate & Fingerprint Booking Portal screenshot 4" },
        { src: "assets/media/afis/5.webp", alt: "AFIS-Like Good Conduct Certificate & Fingerprint Booking Portal screenshot 5" },
        { src: "assets/media/afis/6.webp", alt: "AFIS-Like Good Conduct Certificate & Fingerprint Booking Portal screenshot 6" },
        { src: "assets/media/afis/7.webp", alt: "AFIS-Like Good Conduct Certificate & Fingerprint Booking Portal screenshot 7" },
        { src: "assets/media/afis/8.webp", alt: "AFIS-Like Good Conduct Certificate & Fingerprint Booking Portal screenshot 8" },
        { src: "assets/media/afis/9.webp", alt: "AFIS-Like Good Conduct Certificate & Fingerprint Booking Portal screenshot 9" },
        { src: "assets/media/afis/10.webp", alt: "AFIS-Like Good Conduct Certificate & Fingerprint Booking Portal screenshot 10" },
        { src: "assets/media/afis/good-conduct-portal.webp", alt: "AFIS-Like Good Conduct Certificate & Fingerprint Booking Portal screenshot: good conduct portal" }
      ],
      videos: [
        { src: "assets/media/afis/desktop-biometric-intake.mp4", type: "video/mp4", poster: "assets/img/certificate.jpg" }
      ]
    },
    cib: {
      images: [
        { src: "assets/media/cib/efp-website.webp", alt: "EFP Crime Investigation Bureau Website screenshot: efp website" },
        { src: "assets/media/cib/photo-2026-08-06-01-08-04.webp", alt: "EFP Crime Investigation Bureau Website screenshot: photo 2026 08 06 01 08 04" },
        { src: "assets/media/cib/photo-2026-08-06-01-08-11.webp", alt: "EFP Crime Investigation Bureau Website screenshot: photo 2026 08 06 01 08 11" },
        { src: "assets/media/cib/photo-2026-08-06-01-08-16.webp", alt: "EFP Crime Investigation Bureau Website screenshot: photo 2026 08 06 01 08 16" },
        { src: "assets/media/cib/photo-2026-08-06-01-08-22.webp", alt: "EFP Crime Investigation Bureau Website screenshot: photo 2026 08 06 01 08 22" },
        { src: "assets/media/cib/photo-2026-08-06-01-08-27.webp", alt: "EFP Crime Investigation Bureau Website screenshot: photo 2026 08 06 01 08 27" },
        { src: "assets/media/cib/photo-2026-08-06-01-08-32.webp", alt: "EFP Crime Investigation Bureau Website screenshot: photo 2026 08 06 01 08 32" },
        { src: "assets/media/cib/photo-2026-08-06-01-08-39.webp", alt: "EFP Crime Investigation Bureau Website screenshot: photo 2026 08 06 01 08 39" },
        { src: "assets/media/cib/photo-2026-08-06-01-08-52.webp", alt: "EFP Crime Investigation Bureau Website screenshot: photo 2026 08 06 01 08 52" },
        { src: "assets/media/cib/photo-2026-08-06-01-08-58.webp", alt: "EFP Crime Investigation Bureau Website screenshot: photo 2026 08 06 01 08 58" },
        { src: "assets/media/cib/photo-2026-08-06-01-09-03.webp", alt: "EFP Crime Investigation Bureau Website screenshot: photo 2026 08 06 01 09 03" },
        { src: "assets/media/cib/photo-2026-08-06-01-09-08.webp", alt: "EFP Crime Investigation Bureau Website screenshot: photo 2026 08 06 01 09 08" }
      ]
    }
  }
};
