export const SSN_VERIFICATION_STEPS = [
  {
    title: 'Step 1: Introduction',
    content: 'This script will guide you through the process of verifying your Social Security Number. Please have your Social Security card ready.',
    form: null,
  },
  {
    title: 'Step 2: Enter Your Information',
    content: 'Please enter your name and Social Security Number exactly as they appear on your card.',
    form: [
      {
        label: 'Full Name',
        type: 'text',
        id: 'fullName',
      },
      {
        label: 'Social Security Number',
        type: 'text',
        id: 'ssn',
      },
    ],
  },
  {
    title: 'Step 3: Confirmation',
    content: 'You have entered the following information:',
    form: null,
  },
];
