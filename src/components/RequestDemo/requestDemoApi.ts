export const serviceInterests = [
  'AI Development',
  'Custom Software Development',
  'Web Application Development',
  'Mobile Application Development',
  'SaaS Development',
  'JervixMail',
  'JervixOne',
  'Cloud Solutions',
  'Enterprise Software',
  'IT Consulting',
  'Dedicated Development Team',
  'Not sure yet',
];

export const requestDemoSuccessMessage =
  'Thank you for sharing your project details. Our team will review your service requirement and contact you shortly with the next steps.';

export const careerRoles = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'AI / ML Engineer',
  'Mobile App Developer',
  'UI/UX Designer',
  'Blockchain Developer',
  'Business Development Executive',
  'HR Executive',
];

export const careerEnquirySuccessMessage =
  'Thank you for submitting your application. Our team will review your profile and contact you if there is a suitable next step.';

export const productOptions = [
  'JervixOne',
  'JervixMail',
  'JervixOne + JervixMail',
];

export const productEnquiryTypes = [
  'Product demo',
  'Pricing & licensing',
  'Implementation & setup',
  'Feature fit consultation',
  'Custom product requirement',
];

export const organizationSizes = [
  '1-10 employees',
  '11-50 employees',
  '51-200 employees',
  '201-500 employees',
  '500+ employees',
  'Not sure yet',
];

export const productEnquirySuccessMessage =
  'Thank you for your product enquiry. Our team will review your requirement and contact you with the next step.';

const defaultWebsiteLeadEndpoint =
  'https://api.jervix.com/api/website-leads';

const websiteLeadEndpoint =
  import.meta.env.VITE_WEBSITE_LEAD_ENDPOINT || defaultWebsiteLeadEndpoint;

const candidateLeadEndpoint =
  'https://script.google.com/macros/s/AKfycbx9EWOhzkMbyv5FyfuRkVugJ2o56lCzr1yK5y8csx2wnaO6VGBp9I1quF9JEAnGTB0ZTw/exec';

type LeadResponse = {
  message?: string;
};

export type SubmitStatus = 'idle' | 'success' | 'error';

async function postWebsiteLead(payload: Record<string, string>) {
  try {
    const response = await fetch(websiteLeadEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const result = await response.json().catch(() => null) as LeadResponse | null;

    if (!response.ok) {
      throw new Error(result?.message || 'Unable to submit your request right now.');
    }
  } catch (error) {
    if (error instanceof TypeError) {
      throw new Error('Unable to reach the server. Please check your connection and try again.');
    }

    throw error;
  }
}

export async function submitWebsiteLead(form: HTMLFormElement) {
  const formData = new FormData(form);
  const phone = String(formData.get('phone') || '').trim();

  await postWebsiteLead({
    organizationName: String(formData.get('organizationName') || '').trim(),
    name: String(formData.get('name') || '').trim(),
    email: String(formData.get('email') || '').trim(),
    phone: phone.startsWith('+91') ? phone : `+91 ${phone}`,
    serviceInterest: String(formData.get('serviceInterest') || '').trim(),
    projectBrief: String(formData.get('projectBrief') || '').trim(),
  });
}

export async function submitCareerLead(form: HTMLFormElement) {
  const formData = new FormData(form);
  const phone = String(formData.get('phone') || '').trim();
  const role = String(formData.get('role') || '').trim();
  const currentStatus = String(formData.get('currentStatus') || '').trim();
  const portfolio = String(formData.get('portfolio') || '').trim();
  const skills = String(formData.get('skills') || '').trim();
  const message = String(formData.get('message') || '').trim();

  try {
    await fetch(candidateLeadEndpoint, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        name: String(formData.get('name') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        phone: `'${phone}`,
        role,
        currentStatus,
        portfolio,
        skills,
        message,
      }),
    });
  } catch {
    throw new Error('Unable to save your application. Please try again.');
  }
}

export async function submitProductLead(form: HTMLFormElement) {
  const formData = new FormData(form);
  const phone = String(formData.get('phone') || '').trim();
  const productName = String(formData.get('productName') || 'JervixOne').trim();
  const organizationName = String(formData.get('organizationName') || '').trim();
  const enquiryType = String(formData.get('enquiryType') || '').trim();
  const organizationSize = String(formData.get('organizationSize') || '').trim();
  const timeline = String(formData.get('timeline') || '').trim();
  const requirement = String(formData.get('requirement') || '').trim();

  const detailLines = [
    `Product: ${productName}`,
    enquiryType ? `Enquiry type: ${enquiryType}` : 'Enquiry type: Quick Product Enquiry',
    organizationSize ? `Organization size: ${organizationSize}` : '',
    timeline ? `Timeline: ${timeline}` : '',
    requirement ? `Requirement: ${requirement}` : '',
  ].filter(Boolean);

  await postWebsiteLead({
    leadType: 'product',
    productName,
    enquiryType: enquiryType || 'Quick Product Enquiry',
    organizationName,
    name: String(formData.get('name') || '').trim(),
    email: String(formData.get('email') || '').trim(),
    phone: phone.startsWith('+91') ? phone : `+91 ${phone}`,
    serviceInterest: enquiryType ? `${productName} - ${enquiryType}` : productName,
    projectBrief: detailLines.join('\n'),
  });
}
