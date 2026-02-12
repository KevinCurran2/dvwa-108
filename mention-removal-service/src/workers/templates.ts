interface TemplateData {
  userName: string;
  userEmail: string;
  mentionUrl: string;
  siteDomain: string;
}

interface EmailTemplate {
  subject: string;
  body: string;
}

export function generateRemovalEmail(
  type: string,
  data: TemplateData
): EmailTemplate {
  switch (type) {
    case "GDPR_REQUEST":
      return {
        subject: `GDPR Data Erasure Request - ${data.userName}`,
        body: `Dear Data Protection Officer at ${data.siteDomain},

I am writing to exercise my right to erasure (right to be forgotten) under Article 17 of the General Data Protection Regulation (GDPR).

I request that you erase the following personal data related to me:

URL: ${data.mentionUrl}

My identity details:
- Name: ${data.userName}
- Email: ${data.userEmail}

Under Article 12(3) of the GDPR, you are required to respond to this request within one month.

If you are unable to comply with this request, please provide a detailed explanation of the legal basis for retaining this data.

Regards,
${data.userName}
${data.userEmail}`,
      };

    case "CCPA_REQUEST":
      return {
        subject: `CCPA Right to Delete Request - ${data.userName}`,
        body: `To Whom It May Concern at ${data.siteDomain},

Pursuant to the California Consumer Privacy Act (CCPA), California Civil Code Section 1798.105, I am requesting the deletion of my personal information that your organization has collected.

Specific content to be deleted:
URL: ${data.mentionUrl}

My identity details:
- Name: ${data.userName}
- Email: ${data.userEmail}

Under the CCPA, you are required to respond to this request within 45 days.

Thank you for your prompt attention to this matter.

Sincerely,
${data.userName}
${data.userEmail}`,
      };

    case "GOOGLE_DELISTING":
      return {
        subject: `Google Search Delisting Request - ${data.userName}`,
        body: `This is a request to delist the following URL from Google Search results:

URL: ${data.mentionUrl}
Domain: ${data.siteDomain}

Reason: This page contains personal information about ${data.userName} that is inadequate, irrelevant, or no longer relevant.

This request is made under the "Right to be Forgotten" as established by EU court rulings regarding search engine operators.

Requestor:
- Name: ${data.userName}
- Email: ${data.userEmail}`,
      };

    case "DIRECT_CONTACT":
    default:
      return {
        subject: `Content Removal Request - ${data.userName}`,
        body: `Dear ${data.siteDomain} team,

I am writing to request the removal of content that contains personal information about me.

The content in question is located at:
${data.mentionUrl}

I kindly request that this content be removed or that my personal information be redacted from it.

Please let me know if you need any additional information to process this request.

Thank you,
${data.userName}
${data.userEmail}`,
      };
  }
}
