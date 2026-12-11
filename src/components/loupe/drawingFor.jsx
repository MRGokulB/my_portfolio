import {
  DsaUniverseBeneath,
  EnclaviaBeneath,
  JavaScriptUniverseBeneath,
  ProposalEngineBeneath,
} from './Drawings';

const drawings = {
  enclavia: EnclaviaBeneath,
  'javascript-universe': JavaScriptUniverseBeneath,
  'dsa-universe': DsaUniverseBeneath,
  'proposal-engine': ProposalEngineBeneath,
};

// Returns the drawing element for a project slug, or null when none exists.
export function drawingFor(slug) {
  const Art = drawings[slug];
  return Art ? <Art /> : null;
}
