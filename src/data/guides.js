export const GUIDES = {
  germany: { name: 'Germany', image: '/assets/img/germany.jpg', alt: 'German university campus', featured: true, sources: [['DAAD India','https://www.daad.in/'],['APS India','https://aps-india.de/'],['uni-assist: plan your application','https://www.uni-assist.de/en/how-to-apply/plan-your-application/'],['German Missions in India','https://india.diplo.de/']] },
  usa: { name: 'USA', image: '/assets/img/usa.jpg', alt: 'University campus in the United States', sources: [['EducationUSA','https://educationusa.state.gov/']] },
  uk: { name: 'UK', image: '/assets/img/uk.jpg', alt: 'United Kingdom university campus', sources: [['Study UK','https://study-uk.britishcouncil.org/'],['UK student visa guidance','https://www.gov.uk/student-visa']] },
  canada: { name: 'Canada', image: '/assets/img/canada.jpg', alt: 'Canadian university campus', sources: [['EduCanada','https://www.educanada.ca/'],['Study permit guidance','https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/study-permit.html']] },
  australia: { name: 'Australia', image: '/assets/img/australia.jpg', alt: 'Australian university campus', sources: [['Study Australia','https://www.studyaustralia.gov.au/'],['Student visa guidance','https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/student-500']] }
};

/** Country key from ?country=…, falling back to Germany. */
export const guideKey = (params) => (GUIDES[params.get('country')] ? params.get('country') : 'germany');
