
export type SummationStep = {
  icon: string;
  title: string;
  description: string;
  formula: string;
};

export type SynthesizedAlgorithm = {
  algorithmName: string;
  description: string;
  summation: SummationStep[];
};

export type AlgorithmicSolution = {
  id: string;
  timestamp: string;
  synthesizedAlgorithm: SynthesizedAlgorithm;
  sourceHistory: any; 
};
