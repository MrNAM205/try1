import Shepherd from 'shepherd.js';
import 'shepherd.js/dist/css/shepherd.css';
import '../shepherd-theme.css';

const tour = new Shepherd.Tour({
    defaultStepOptions: {
      cancelIcon: {
        enabled: true,
      },
      classes: 'shepherd-custom',
      scrollTo: { behavior: 'smooth', block: 'center' },
    },
    useModalOverlay: true,
});

tour.addStep({
    id: 'ucc-intro',
    text: 'Welcome to the UCC-1 Filing Creator tour! This will guide you through creating a financing statement.',
    buttons: [
        {
            text: 'Next',
            action: tour.next
        }
    ]
});

tour.addStep({
    id: 'debtor-name',
    text: 'First, enter the Debtor\'s name. This is typically your legal fiction or "strawman" name in all caps.',
    attachTo: { element: '#debtorName', on: 'bottom' },
    buttons: [
        {
            text: 'Back',
            action: tour.back
        },
        {
            text: 'Next',
            action: tour.next
        }
    ]
});

tour.addStep({
    id: 'secured-party-name',
    text: 'Next, enter the Secured Party\'s name. This is your "living man/woman" name.',
    attachTo: { element: '#securedPartyName', on: 'bottom' },
    buttons: [
        {
            text: 'Back',
            action: tour.back
        },
        {
            text: 'Next',
            action: tour.next
        }
    ]
});

tour.addStep({
    id: 'collateral-description',
    text: 'Describe the collateral. This can include property, future earnings, and your birth certificate.',
    attachTo: { element: '#collateralDescription', on: 'top' },
    buttons: [
        {
            text: 'Back',
            action: tour.back
        },
        {
            text: 'Next',
            action: tour.next
        }
    ]
});

tour.addStep({
    id: 'generate-button',
    text: 'Finally, click here to generate the UCC-1 filing document.',
    attachTo: { element: '#generate-ucc-1-button', on: 'bottom' },
    buttons: [
        {
            text: 'Back',
            action: tour.back
        },
        {
            text: 'Finish',
            action: tour.complete
        }
    ]
});

export default tour;
