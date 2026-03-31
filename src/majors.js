const MAJORS = {
  "Art": ["Art History, Criticism and Conservation","Design and Visual Communications","Drama and Theatre Arts","Music Performance","Music","Visual and Performing Arts"],
  "Business": ["Accounting","Business Administration and Management","Business/Managerial Economics","Economics","Entrepreneurship","Finance","Information Resources Management","Labor and Industrial Relations","Marketing"],
  "Education": ["Special Education (Secondary)","Elementary Education","Secondary Education","Special Education"],
  "Health": ["Nursing (RN, BSN)"],
  "Humanities": ["African-American/Black Studies","Asian Studies","Christian Studies","Classics and Classical Languages","Communication Studies/Rhetoric","Communication and Journalism","Creative Writing","English Language and Literature","Foreign Languages and Literatures","French","History","Humanities/Humanistic Studies","Italian","Journalism","Latin American Studies","Liberal Arts and Sciences","Philosophy","Public Relations","Radio, Television, and Digital Communication","Religion/Religious Studies","Spanish","Theology"],
  "Law and Politics": ["International Relations and Affairs","Political Science and Government","Social Work","Sociology"],
  "STEM": ["Biochemistry","Biology/Biological Sciences","Chemistry","Computer Science","Environmental Studies","Financial Mathematics","Mathematics","Physics"],
  "Social Science": ["Anthropology","Psychology"],
  "Other": ["Criminal Justice/Safety Studies","Sport and Fitness Administration/Management"]
};

export const allMajors = Object.entries(MAJORS).flatMap(([group, majors]) =>
  majors.map(name => ({ group, name }))
);
