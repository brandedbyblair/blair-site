// round 4 enrollment schedule (all times central). change these each round.
export const SLUG = 'booked-branded-mentorship';
export const EARLY = Date.parse('2027-01-13T12:00:00-06:00'); // waitlist early access (private link only)
export const OPEN = Date.parse('2027-01-15T12:00:00-06:00');  // open to everyone
export const EARLY_KEY = 'r4first';                           // goes in the waitlist email: /mentorship?early=r4first
export const SPOTS = 10;
// where "mentorship" in the nav points: the waitlist until enrollment opens
export const navHref = (now = Date.now()) => (now >= OPEN ? '/mentorship' : '/waitlist');
