import { portfolioData } from '../../data/portfolio';
import { records } from '../../data/projectRecords';

export const releases = [
  {
    id: 9,
    color: '#ee734f',
    ink: '#4b1526',
    bpm: 90,
    root: 50,
    motif: [0, 7, 10, 14, 7, 5, 3, 10],
  },
  {
    id: 10,
    color: '#bfd6ef',
    ink: '#203a69',
    bpm: 105,
    root: 48,
    motif: [0, 3, 7, 12, 10, 7, 3, 5],
  },
  { id: 1, color: '#cfdf84', ink: '#314431', bpm: 80, root: 53, motif: [0, 4, 7, 11, 9, 7, 4, 2] },
].map((release, index) => ({
  ...release,
  number: String(index + 1).padStart(2, '0'),
  project: portfolioData.projects.find((item) => item.id === release.id),
  record: records[release.id],
}));
