export type Location = {
  id: string;
  name: string;
  building: string;
  floor: string;
  lat: number;
  lng: number;
  type: 'classroom' | 'lab' | 'workshop' | 'office' | 'building';
  description: string;
};

export const locations: Location[] = [
  {
    id: 'lg-03',
    name: 'LG-03',
    building: 'Tech Block',
    floor: 'Lower Ground',
    lat: 26.845,
    lng: 75.805,
    type: 'classroom',
    description: 'A standard classroom for lectures and tutorials.'
  },
  {
    id: 'lab-101',
    name: 'Lab-101 Mechanical Workshop',
    building: 'Workshop Block',
    floor: 'Ground',
    lat: 26.846,
    lng: 75.806,
    type: 'workshop',
    description: 'Equipped for mechanical engineering practicals.'
  },
  {
    id: 'thermal-eng-lab',
    name: 'Thermal Engineering Lab',
    building: 'Tech Block',
    floor: '1st',
    lat: 26.8455,
    lng: 75.8055,
    type: 'lab',
    description: 'Advanced lab for thermal dynamics experiments.'
  },
  {
    id: 'admin-block',
    name: 'Admin Block',
    building: 'Admin Block',
    floor: 'All',
    lat: 26.844,
    lng: 75.804,
    type: 'building',
    description: 'Central administration building for all official queries.'
  },
  {
    id: 'dean-office',
    name: 'Dean Academics Office',
    building: 'Admin Block',
    floor: '1st',
    lat: 26.8441,
    lng: 75.8041,
    type: 'office',
    description: 'Office of the Dean of Academics.'
  },
  {
    id: 'cr-205',
    name: 'CR-205',
    building: 'Tech Block',
    floor: '2nd',
    lat: 26.8452,
    lng: 75.8052,
    type: 'classroom',
    description: 'A classroom on the second floor of the Tech Block.'
  },
   {
    id: 'computer-lab-3',
    name: 'Computer Lab 3',
    building: 'Tech Block',
    floor: '3rd',
    lat: 26.8458,
    lng: 75.8058,
    type: 'lab',
    description: 'A computer lab with high-end systems for programming.'
  }
];
