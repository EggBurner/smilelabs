# Acceptance Criteria

## US-01
- AC-01.1 - Given a visitor opens the Brightline Dental public application, When the visitor requests the Home page, Then the page displays Brightline Dental and a description of the clinic's main benefits.
- AC-01.2 - Given a visitor views the Home page, When the visitor inspects the page content, Then the page contains navigation toward the clinic's services, team, booking, contact, and privacy information.

## US-02
- AC-02.1 - Given a visitor is on any public page, When the visitor views the application navigation, Then the navigation provides links to Home, Services, Team, Book, Contact, and Privacy.
- AC-02.2 - Given a visitor activates one public navigation link, When the corresponding route loads, Then the route displays the content associated with the selected page.

## US-03
- AC-03.1 - Given a mobile visitor views a public page, When the visitor scrolls to any position, Then a sticky bottom bar remains visible.
- AC-03.2 - Given a mobile visitor views the sticky bottom bar, When the visitor inspects it, Then it contains a Call action and a Book action.

## US-04
- AC-04.1 - Given a prospective patient opens the Services page, When the page finishes loading, Then the clinic's available dental services are displayed.
- AC-04.2 - Given the service catalog is empty, When a prospective patient opens the Services page, Then the page displays an empty-service-catalog state rather than fabricated services.

## US-05
- AC-05.1 - Given the dental service catalog contains a listed service, When a prospective patient views that service, Then the service has a visible name and a visible description.
- AC-05.2 - Given a service has no configured description, When a prospective patient views the Services page, Then the service is not presented without an explicit missing-description state.

## US-06
- AC-06.1 - Given a prospective patient opens the Team page, When the page finishes loading, Then the clinic team members are displayed.
- AC-06.2 - Given the team catalog is empty, When a prospective patient opens the Team page, Then the page displays an empty-team state rather than fabricated team members.

## US-07
- AC-07.1 - Given a team member is configured, When a prospective patient views the member's profile, Then the member's name, role, and professional profile summary are visible.
- AC-07.2 - Given a team member profile omits a required name, role, or professional profile summary, When the Team page renders, Then that incomplete profile is not rendered as a complete team member.

## US-08
- AC-08.1 - Given a prospective patient selects the Book page or Book action, When the route loads, Then the appointment request form is available.
- AC-08.2 - Given a prospective patient submits no data, When the Book page is initially displayed, Then the page does not submit an appointment request and the form remains visible.

## US-09
- AC-09.1 - Given a prospective patient opens the appointment form, When the patient enters a name and phone number, Then the form accepts both values as separate appointment-request fields.
- AC-09.2 - Given a prospective patient omits the name or phone number, When the patient attempts to submit, Then the API rejects the appointment request and the UI identifies the missing field.

## US-10
- AC-10.1 - Given a prospective patient opens the appointment form, When the patient enters an email address, Then the form accepts the value as the email field.
- AC-10.2 - Given a prospective patient omits the email address or enters an invalid email format, When the patient attempts to submit, Then the API rejects the appointment request and the UI identifies the email field.

## US-11
- AC-11.1 - Given the dental service catalog contains configured services, When a prospective patient opens the appointment form, Then the service field presents those services as selectable values.
- AC-11.2 - Given a prospective patient submits without a selected dental service, When the API validates the payload, Then the appointment request is rejected.

## US-12
- AC-12.1 - Given a prospective patient opens the appointment form, When the patient chooses a preferred date and time, Then both values are included separately in the submitted appointment request.
- AC-12.2 - Given a prospective patient omits the preferred date or preferred time, When the patient attempts to submit, Then the API rejects the appointment request and the UI identifies the missing field.

## US-13
- AC-13.1 - Given a prospective patient opens the appointment form, When the patient enters text in the message field, Then the text is included in the submitted appointment request.

## US-14
- AC-14.1 - Given a prospective patient views the appointment form, When the patient inspects the name, phone, email, service, preferred date, preferred time, and message fields, Then each field visibly indicates whether it is required.
- AC-14.2 - Given a required field is omitted, When the prospective patient attempts to submit, Then the form prevents acceptance and identifies which required field is missing.

## US-15
- AC-15.1 - Given a prospective patient submits an invalid value, When field validation completes, Then the UI displays an error at or next to the field containing that invalid value.
- AC-15.2 - Given a prospective patient corrects an invalid value, When the field validation runs again, Then the field-specific error is removed for that value.

## US-16
- AC-16.1 - Given a valid appointment request passes API validation and both required email deliveries succeed, When the API completes processing, Then the API returns a successful response and the Book page displays an appointment-request accepted confirmation.
- AC-16.2 - Given a valid appointment request fails API validation or email processing, When the API completes processing, Then the API does not return the successful confirmation response.

## US-17
- AC-17.1 - Given a valid appointment request is processed successfully, When the patient confirmation email is sent, Then it identifies Brightline Dental and states that an appointment request was submitted.
- AC-17.2 - Given the patient confirmation email fails to send, When the API handles the delivery result, Then the submission is not shown as successful.

## US-18
- AC-18.1 - Given an appointment submission fails due to an API or email service error, When the error response reaches the Book page, Then the page displays a retry or support message and does not display acceptance.
- AC-18.2 - Given a submission failure occurs, When the patient activates the retry action, Then the patient can resubmit the appointment request.

## US-19
- AC-19.1 - Given a valid appointment request passes Zod validation, When the API processes the request, Then the API sends one clinic notification through Resend.
- AC-19.2 - Given a Zod-invalid appointment request is received, When the API validates it, Then no clinic notification is sent.

## US-20
- AC-20.1 - Given a valid appointment request contains a name, phone, email, selected service, preferred date, preferred time, and message, When the clinic notification is generated, Then it contains all seven values.

## US-21
- AC-21.1 - Given an appointment payload contains a non-empty hidden honeypot field, When the API receives the payload, Then the API rejects or silently discards the submission and sends no patient or clinic email.
- AC-21.2 - Given an appointment payload contains an empty hidden honeypot field and passes all Zod rules, When the API receives the payload, Then the submission follows the normal valid-request process.

## US-22
- AC-22.1 - Given a prospective patient opens the Contact page, When the page finishes loading, Then the page displays Brightline Dental's configured phone number and email address.
- AC-22.2 - Given no configured Brightline Dental contact value exists, When a prospective patient opens the Contact page, Then the page does not display a fabricated phone number or email address.

## US-23
- AC-23.1 - Given a prospective patient opens the Contact page, When the page finishes loading, Then it displays the configured Brightline Dental address.
- AC-23.2 - Given directions context is configured, When a prospective patient views the Contact page, Then the configured directions context is displayed.

## US-24
- AC-24.1 - Given a visitor opens the Privacy page, When the page finishes loading, Then it displays the Brightline Dental privacy information.
- AC-24.2 - Given a visitor inspects the Privacy page, When the page renders, Then it explains handling of information submitted through the appointment form.

## US-25
- AC-25.1 - Given the clinic operating hours are configured and the visitor's current time matches an operating hour, When the Open now/Closed badge renders, Then it displays Open now.
- AC-25.2 - Given the clinic operating hours are configured and the visitor's current time is outside operating hours, When the Open now/Closed badge renders, Then it displays Closed.
hours 9:00 - 20:00 utc

## US-26
- AC-26.1 - Given a returning patient activates the Call action on a supported calling device, When the action is processed, Then the device initiates a call to Brightline Dental's configured phone number.
- AC-26.2 - Given the visitor uses a device that does not support call initiation, When the visitor activates the Call action, Then the configured phone number remains available for manual dialing.

## US-26.3
- AC-26.3 - Given the Contact page or sticky bar is rendered on a supported device, When the configured Brightline Dental phone number is missing, Then the Call action is not shown with a fabricated number.

## US-27
- AC-27.1 - Given a prospective patient activates the Book action, When the action is processed, Then the visitor is taken to the Book page.
- AC-27.2 - Given the Book page loads, When the route finishes rendering, Then the appointment request form is visible.

## US-28
- AC-28.1 - Given a prospective dental patient views a dental service, When the page displays the service, Then the service is presented as a description of an available service rather than a guaranteed outcome.
- AC-28.2 - Given a prospective dental patient views service content, When the patient compares the content with treatment suitability, Then no content states or implies that every patient will receive the same guaranteed result.

## US-29
- AC-29.1 - Given a prospective dental patient chooses a preferred date and time, When the patient views the booking form, Then the interface identifies those values as preferred availability rather than a confirmed appointment.
- AC-29.2 - Given a valid appointment request is submitted, When a confirmation is displayed or sent, Then it does not state that the preferred appointment is confirmed before clinic approval.

## US-30
- AC-30.1 - Given a patient opens the appointment form, When the patient inspects the fields, Then the form requests name, phone, email, service, preferred date/time, message, and the hidden honeypot field only.
- AC-30.2 - Given a patient submits an appointment request, When the API receives the payload, Then it does not require unrelated personal or medical fields that are absent from userstories.md.

## US-31
- AC-31.1 - Given a clinic administrator changes the authoritative clinic operating-hours setting, When the Open now/Closed badge is rendered, Then it uses the changed value.
- AC-31.2 - Given the authoritative operating-hours setting is unchanged, When two patient-facing views are rendered, Then both derive the same open or closed status for the same date and time.

## US-32
- AC-32.1 - Given the authoritative dental service catalog contains a named service, When the Services page and Book form are both rendered, Then both expose the same service name.
- AC-32.2 - Given the authoritative dental service catalog removes a service, When the Services page and Book form are rendered again, Then neither presents the removed service.

## US-33
- AC-33.1 - Given Brightline Dental identity, address, contact details, or operating hours are configured, When public pages or generated metadata display them, Then the displayed values match the same authoritative values.
- AC-33.2 - Given an authoritative clinic value changes, When public pages and generated metadata render again, Then no unchanged conflicting copy from the prior value remains in the same application configuration.

## US-34
- AC-34.1 - Given the patient confirmation or clinic notification is generated, When the recipient inspects the email, Then the email identifies Brightline Dental.
- AC-34.2 - Given an appointment-request email is generated, When the recipient inspects the email, Then the email clearly describes the appointment request and does not imply that it is unrelated clinic correspondence.

## US-35
- AC-35.1 - Given a clinic representative opens the Privacy page, When the representative inspects the appointment-form section, Then the section describes which submitted fields are collected.
- AC-35.2 - Given a clinic representative inspects the Privacy page, When the representative reviews communication purposes, Then the page identifies appointment follow-up and notification purposes for the submitted information.

## US-36
- AC-36.1 - Given the application source is inspected, When public routes and server behavior are identified, Then they are implemented with Next.js 16 App Router and TypeScript.
- AC-36.2 - Given a clean source checkout is built, When the Next.js 16 App Router build runs, Then it completes with TypeScript compilation enabled.

## US-37
- AC-37.1 - Given the application is viewed at narrow and wide viewport widths, When responsive layouts render, Then Tailwind CSS layouts adapt without overlap or horizontal scrolling.
- AC-37.2 - Given an interactive application control is rendered, When the viewport changes from mobile to desktop width, Then the control remains visible and usable.

## US-38
- AC-38.1 - Given a public page loads, When text typography is rendered, Then Plus Jakarta Sans is the configured application typeface.

## US-39
- AC-39.1 - Given a public page renders, When the visual palette is inspected, Then the interface uses teal, white, and neutral visual tokens as defined by the project configuration; no exact values are defined in notes.md.
- AC-39.2 - Given a public page renders, When backgrounds and cards are inspected, Then no template-style gradient is present.

## US-40
- AC-40.1 - Given an appointment request is submitted, When the UI sends the payload, Then it is handled by a Next.js API route.
- AC-40.2 - Given the API route is unavailable, When an appointment request is submitted, Then the UI does not display acceptance and reports the submission failure.

## US-41
- AC-41.1 - Given an appointment payload reaches the API route, When Zod validation runs, Then the payload must satisfy every configured appointment-field rule before processing continues.
- AC-41.2 - Given an appointment payload fails Zod validation, When the API responds, Then no patient confirmation or clinic notification email is sent.

## US-42
- AC-42.1 - Given the source repository is inspected, When repository files are searched for Resend credentials, Then no credential value is stored in source-control-tracked files.
- AC-42.2 - Given the application starts with Resend environment variables configured, When the API prepares email delivery, Then the Resend credentials are loaded from environment configuration.

## US-43
- AC-43.1 - Given a valid appointment request is processed, When Resend delivery is invoked, Then Resend sends a patient confirmation and a clinic notification.
- AC-43.2 - Given Resend rejects either required email, When the API handles the provider response, Then the API reports failure and does not state that the appointment request was accepted.

## US-44
- AC-44.1 - Given the API route receives a malformed or unsupported request, When server-side handling completes, Then the route returns an error response and sends no email.
- AC-44.2 - Given a patient or clinic email delivery fails, When server-side error handling processes the provider result, Then the response is an error and the UI does not display acceptance.

## US-45
- AC-45.1 - Given a patient enters or changes a value in the Book form, When Zod field validation runs, Then structured form state is updated for the corresponding field.
- AC-45.2 - Given Zod returns a field validation error, When the form state is rendered, Then the UI displays the matching field-level error.

## US-46
- AC-46.1 - Given the hidden honeypot field contains a value, When the API route validates the payload, Then that field is detected and no valid-patient email is sent.
- AC-46.2 - Given the hidden honeypot field is empty, When a payload is otherwise valid, Then the field does not block the normal patient confirmation or clinic notification process.

## US-47
- AC-47.1 - Given a public Brightline Dental page renders, When JSON-LD is inspected, Then it identifies Brightline Dental using the Dentist schema type.
- AC-47.2 - Given the clinic identity or generated JSON-LD is inspected, When values are compared with configured clinic data, Then JSON-LD values match the authoritative clinic identity.

## US-48
- AC-48.1 - Given the application is deployed, When the sitemap is requested, Then it includes Home, Services, Team, Book, Contact, and Privacy routes.
- AC-48.2 - Given a route is added to the public indexable route set, When the sitemap is regenerated, Then the route appears in the sitemap.

## US-49
- AC-49.1 - Given the application is deployed, When the robots file is requested, Then it is available and contains the configured crawler access rules.
- AC-49.2 - Given a crawler reads the robots file, When it evaluates a public application route, Then the route access result matches the declared public or excluded boundary.

## US-50
- AC-50.1 - Given a Brightline Dental page link is shared, When the link preview metadata is inspected, Then the configured Open Graph image is referenced.
- AC-50.2 - Given the Open Graph image is requested, When the resource is served, Then it returns a valid image response for link previews.

## US-51
- AC-51.1 - Given a public route is rendered, When browser metadata is inspected, Then the route has a title and description.
- AC-51.2 - Given two public routes are rendered, When their metadata is compared, Then each route's title and description describe that route without duplicating another route's route-specific metadata.

## US-52
- AC-52.1 - Given a page contains a responsive image, When the image is rendered at supported viewport widths, Then the browser receives an appropriately sized source.
- AC-52.2 - Given an image resource is served, When a supported Next.js image optimization endpoint is used, Then the response is an optimized image format or size for the requesting viewport.

## US-53
- AC-53.1 - Given a public page loads with network assets enabled, When Next.js renders fonts, Then Plus Jakarta Sans is delivered by the optimized Next.js font mechanism.
- AC-53.2 - Given above-the-fold content renders, When assets load, Then they do not change the defined above-the-fold layout dimensions after initial text paint.

## US-54
- AC-54.1 - Given a developer configures the application locally or in deployment, When required service values are absent or present, Then the application reads their names from declared environment-variable configuration.
- AC-54.2 - Given a required environment variable is missing at startup or first use, When the application prepares the Resend integration, Then it reports a configuration error rather than silently using a credential.

## US-55
- AC-55.1 - Given a visitor sets the viewport to a mobile narrow width, When all public pages render, Then all content and controls remain visible without horizontal scrolling.
- AC-55.2 - Given a visitor sets the viewport to a desktop wide width, When all public pages render, Then all content and controls remain visible without overlap or horizontal scrolling.

## US-56
- AC-56.1 - Given a keyboard or screen-reader user opens any public page, When the user traverses navigation, forms, actions, and status messages, Then every control exposes an operable name or accessible label.
- AC-56.2 - Given a keyboard user activates a control, When focus moves or an action completes, Then the control is reachable and the result is announced or visually and semantically observable.

## US-57
- AC-57.1 - Given a public page is rendered, When text, controls, and focus states are inspected, Then readable text sizes and descriptive labels are present and focus states are distinguishable.
- AC-57.2 - Given text and interface colors are tested, When contrast is measured with an applicable WCAG contrast calculation, Then text and essential controls meet the applicable WCAG contrast ratio.

## US-58
- AC-58.1 - Given a public page is rendered, When its document structure is inspected, Then the page uses semantic landmarks and headings.
- AC-58.2 - Given a screen-reader user navigates headings, When heading levels are traversed, Then the levels form a hierarchical page outline without skipped page-content levels.

## US-59
- AC-59.1 - Given a prospective patient submits the appointment form over an external network, When the browser sends the payload, Then the request uses HTTPS.
- AC-59.2 - Given a prospective patient submits the appointment form over HTTP, When the application deployment is configured for production, Then the submission is redirected to or unavailable except through HTTPS.

## US-60
- AC-60.1 - Given the API receives a malformed appointment payload, When Zod validation completes, Then no patient or clinic email is sent.
- AC-60.2 - Given the API receives an unexpected payload shape, When validation rejects the shape, Then the API returns an error and no partial email delivery is initiated.

## US-61
- AC-61.1 - Given a public page loads, When layout stability is measured, Then a layout-shift metric is reported; an exact layout-shift threshold is not defined in notes.md.
- AC-61.2 - Given a public page loads on a standard test device, When loading performance is measured, Then the result must meet the Lighthouse 90+ performance score defined for US-62.

## US-62
- AC-62.1 - Given the Home, Services, Team, Book, Contact, and Privacy pages are measured in Lighthouse, When each of the four score categories is reported, Then performance, accessibility, best practices, and SEO each score at least 90.
- AC-62.2 - Given a Lighthouse score falls below 90 on any required page or category, When the report is reviewed, Then the page or category is not accepted as meeting the launch quality target.

## US-63
- AC-63.1 - Given JavaScript-dependent enhancements are unavailable on a public informational page, When the visitor loads the page, Then the main page content remains visible.
- AC-63.2 - Given JavaScript is unavailable on an informational page, When the visitor follows public navigation links, Then the links load their corresponding public routes.

## US-64
- AC-64.1 - Given the declared Next.js 16 configuration and source checkout are available, When the production build command completes, Then the application build succeeds.
- AC-64.2 - Given a successful production build is available, When the production start command runs, Then the application becomes reachable over the configured local or deployed HTTP endpoint.

## US-65
- AC-65.1 - Given an appointment submission is received or email delivery is attempted, When the application records operational information, Then logs or provider responses identify the submission or delivery outcome.
- AC-65.2 - Given an operational log contains appointment details or email payload content, When the log is inspected, Then sensitive patient content is not exposed beyond the clinic administrator's necessary diagnostic purpose.

## US-66
- AC-66.1 - Given an application error occurs, When the error is shown to a visitor, Then the displayed message contains no stack trace or credential.
- AC-66.2 - Given an API or email provider failure occurs, When the response is returned, Then the visitor sees a support or retry message rather than internal provider details.

## US-67
- AC-67.1 - Given the configured booking API rate limit has not been exceeded, When a visitor submits a complete valid appointment payload, Then the API processes the submission normally.
- AC-67.2 - Given the configured booking API rate limit has been exceeded, When another appointment payload is submitted, Then the API rejects the submission and sends no patient or clinic email.
- AC-67.3 - Given a rate-limited submission is received, When the API returns the rejection, Then the Book page does not display appointment-request acceptance.

## US-68
- AC-68.1 - Given the clinic's timezone is configured and the visitor timezone differs, When the Open now/Closed badge is rendered at a given instant, Then the badge uses the clinic timezone to determine the clinic's local operating status.
- AC-68.2 - Given the clinic timezone is not configured, When the Open now/Closed badge is rendered, Then the clinic timezone value is reported as missing and no timezone-local open or closed determination is invented.

## US-69
- AC-69.1 - Given a prospective patient enters a phone number that satisfies the configured phone validation format, When the phone field is validated, Then the form accepts the value.
- AC-69.2 - Given a prospective patient enters a phone number that does not satisfy the configured phone validation format, When the phone field is validated, Then the form identifies the phone field as invalid.
- AC-69.3 - Given a prospective patient submits an invalid phone number, When the API validates the booking payload, Then the appointment request is rejected and no patient or clinic email is sent.

## US-70
- AC-70.1 - Given a prospective patient opens the appointment form, When the form instructions are displayed, Then the form includes a visible note stating that the patient should not enter medical details.
- AC-70.2 - Given a prospective patient views the no-medical-details note, When the patient inspects it, Then the note is displayed next to or within the appointment form rather than only in hidden metadata.

## US-71
- AC-71.1 - Given a visitor views any public page, When the page footer is rendered, Then the footer identifies Brightline Dental as a fictional clinic.
- AC-71.2 - Given a visitor views the page footer, When the visitor inspects the concept-project disclaimer, Then the disclaimer states that the site does not accept real bookings.
- AC-71.3 - Given a visitor submits the appointment form, When the concept-project disclaimer is viewed, Then it does not change the appointment submission behavior specified for the form.

## US-72
- AC-72.1 - Given Resend is configured for Brightline Dental email delivery, When the application prepares a patient confirmation or clinic notification, Then the sender address uses the verified Resend sender domain.
- AC-72.2 - Given the configured sender domain is not verified in Resend, When the application prepares an appointment email, Then email delivery is reported as unavailable and no appointment acceptance is shown.
- AC-72.3 - Given a valid appointment payload is processed and Resend accepts both required emails, When delivery completes, Then both emails use the verified Brightline Dental sender address.

## Open Issues
- US-25 and US-68 - The clinic timezone and operating hours are not defined in notes.md.
- US-67 - The notes.md do not define the booking API rate-limit threshold, time window, or identifier used to count submissions.
- US-69 - The notes.md do not define the accepted phone number format or country-specific validation rules.
- US-72 - The notes.md do not provide the verified Resend sender domain or sender address.
